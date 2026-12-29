import { NextRequest, NextResponse } from 'next/server';
import { calculateAuthoritativeOrderTotals } from '@/lib/pricing';

const PAYSTACK_BASE_URL = 'https://api.paystack.co';

export async function POST(request: NextRequest) {
  try {
    const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY || '';
    if (!paystackSecretKey) {
      return NextResponse.json(
        { error: 'Paystack is not configured on this server (missing PAYSTACK_SECRET_KEY).' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { email, items, deliveryOption, promoCode, paymentMethod, metadata, callback_url } = body;

    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 });
    }

    const totals = calculateAuthoritativeOrderTotals(items, deliveryOption, promoCode);
    if ('error' in totals) return NextResponse.json({ error: totals.error }, { status: totals.status });

    const orderNumber =
      typeof metadata?.orderNumber === 'string'
        ? metadata.orderNumber
        : `TOM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const origin = request.nextUrl.origin || process.env.NEXT_PUBLIC_SITE_URL || 'https://tomis.fit';
    const resolvedCallbackUrl = typeof callback_url === 'string' && callback_url ? callback_url : `${origin}/checkout/verify`;

    const channels =
      paymentMethod === 'bank-transfer'
        ? ['bank_transfer', 'bank']
        : ['card', 'bank', 'ussd', 'bank_transfer'];

    const amountInKobo = Math.round(totals.total * 100);
    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${paystackSecretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: amountInKobo,
        currency: 'NGN',
        channels,
        metadata: {
          ...metadata,
          orderNumber,
          deliveryOption,
          promoCode: typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : null,
          serverSubtotal: totals.subtotal,
          serverShipping: totals.shipping,
          serverDiscount: totals.discount,
          serverTotal: totals.total,
          custom_fields: [
            { display_name: 'Order Number', variable_name: 'order_number', value: orderNumber },
          ],
        },
        callback_url: resolvedCallbackUrl,
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.status || !data.data?.authorization_url) {
      return NextResponse.json(
        { error: data.message || 'Paystack payment initialization failed.' },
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
          provider: 'paystack',
          providerReference: data.data.reference,
          amount: totals.total,
          currency: 'NGN',
          status: 'pending',
          metadata: { accessCode: data.data.access_code, channels },
        });
      } catch (dbErr) {
        console.warn('Could not persist pending Paystack payment record:', dbErr);
      }
    }

    return NextResponse.json({
      status: true,
      data: {
        authorization_url: data.data.authorization_url,
        access_code: data.data.access_code,
        reference: data.data.reference,
        orderNumber,
        totals,
      },
    });
  } catch (error) {
    console.error('Paystack initialization error:', error);
    return NextResponse.json({ error: 'Payment initialization failed.' }, { status: 500 });
  }
}
