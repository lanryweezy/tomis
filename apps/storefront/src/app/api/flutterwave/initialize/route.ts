import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/data/products';

const FLUTTERWAVE_BASE_URL = 'https://api.flutterwave.com/v3';

const deliveryPrices: Record<string, number> = {
  'lagos-standard': 1500,
  'lagos-express': 3000,
  nationwide: 2500,
  'nationwide-express': 5000,
};

function getServerTotal(items: unknown, deliveryOption: unknown, promoCode: unknown) {
  if (!Array.isArray(items) || items.length === 0) {
    return { error: 'At least one cart item is required.' } as const;
  }

  let subtotal = 0;
  for (const item of items) {
    if (!item || typeof item !== 'object') return { error: 'Invalid cart item.' } as const;
    const { variantId, size, quantity } = item as Record<string, unknown>;
    if (
      typeof variantId !== 'string' ||
      typeof size !== 'string' ||
      !Number.isInteger(quantity) ||
      Number(quantity) < 1 ||
      Number(quantity) > 20
    ) {
      return { error: 'Invalid cart item details.' } as const;
    }
    const product = products.find(candidate => candidate.variants.some(variant => variant.id === variantId));
    const variant = product?.variants.find(candidate => candidate.id === variantId);
    const sizeOption = product?.sizes.find(candidate => candidate.value === size && candidate.inStock);
    if (!product || !variant || !sizeOption || !variant.inStock) {
      return { error: 'One or more selected items are unavailable.' } as const;
    }
    subtotal += (variant.salePrice || variant.price) * Number(quantity);
  }

  const deliveryKey = typeof deliveryOption === 'string' ? deliveryOption : 'lagos-standard';
  const baseDelivery = deliveryPrices[deliveryKey];
  if (baseDelivery === undefined) return { error: 'Invalid delivery option.' } as const;

  const isFreeEligible = subtotal >= 50000 && (deliveryKey === 'lagos-standard' || deliveryKey === 'nationwide');
  const shipping = isFreeEligible ? 0 : baseDelivery;

  const normalizedPromo = typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : '';
  const discount = normalizedPromo === 'TOMIS10' ? Math.round(subtotal * 0.1) : 0;

  return {
    subtotal,
    shipping,
    discount,
    total: Math.max(0, subtotal + shipping - discount),
  } as const;
}

export async function POST(request: NextRequest) {
  try {
    const flwSecretKey = process.env.FLUTTERWAVE_SECRET_KEY || process.env.FLW_SECRET_KEY || '';
    if (!flwSecretKey) {
      return NextResponse.json(
        { error: 'Flutterwave is not configured on this server (missing FLUTTERWAVE_SECRET_KEY).' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { email, phone, name, items, deliveryOption, promoCode, metadata, redirect_url } = body;

    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 });
    }

    const totals = getServerTotal(items, deliveryOption, promoCode);
    if ('error' in totals) return NextResponse.json({ error: totals.error }, { status: 400 });

    const orderNumber =
      typeof metadata?.orderNumber === 'string'
        ? metadata.orderNumber
        : `TOM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const txRef = `TOM-FLW-${orderNumber}-${Date.now().toString(36).toUpperCase()}`;
    const origin = request.nextUrl.origin || process.env.NEXT_PUBLIC_SITE_URL || 'https://tomis.fit';
    const resolvedRedirectUrl =
      typeof redirect_url === 'string' && redirect_url
        ? redirect_url
        : `${origin}/checkout/verify?provider=flutterwave`;

    const response = await fetch(`${FLUTTERWAVE_BASE_URL}/payments`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${flwSecretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        tx_ref: txRef,
        amount: totals.total,
        currency: 'NGN',
        redirect_url: resolvedRedirectUrl,
        payment_options: 'card, banktransfer, ussd, account',
        customer: {
          email,
          phonenumber: typeof phone === 'string' ? phone : undefined,
          name: typeof name === 'string' && name.trim() ? name.trim() : email.split('@')[0],
        },
        customizations: {
          title: 'TOMIS',
          description: `Tomis Order ${orderNumber}`,
          logo: `${origin}/images/brand/monogram.svg`,
        },
        meta: {
          ...metadata,
          orderNumber,
          deliveryOption,
          promoCode: typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : null,
          serverSubtotal: totals.subtotal,
          serverShipping: totals.shipping,
          serverDiscount: totals.discount,
          serverTotal: totals.total,
        },
      }),
    });

    const data = await response.json();
    if (!response.ok || data.status !== 'success' || !data.data?.link) {
      return NextResponse.json(
        { error: data.message || 'Flutterwave payment initialization failed.' },
        { status: 502 }
      );
    }

    // Record pending payment in Postgres when orderId is a real UUID and DB is connected
    const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
    const orderId = typeof metadata?.orderId === 'string' ? metadata.orderId : '';
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderId);
    if (hasDb && isUuid) {
      try {
        const { db, payments } = await import('@tomis/database');
        await db.insert(payments).values({
          orderId,
          provider: 'flutterwave',
          providerReference: txRef,
          amount: totals.total,
          currency: 'NGN',
          status: 'pending',
          metadata: { checkoutLink: data.data.link },
        });
      } catch (dbErr) {
        console.warn('Could not persist pending Flutterwave payment record:', dbErr);
      }
    }

    return NextResponse.json({
      status: true,
      data: {
        authorization_url: data.data.link,
        reference: txRef,
        orderNumber,
        totals,
      },
    });
  } catch (error) {
    console.error('Flutterwave initialization error:', error);
    return NextResponse.json({ error: 'Flutterwave payment initialization failed.' }, { status: 500 });
  }
}
