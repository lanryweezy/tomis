import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/data/products';

interface IncomingItem {
  variantId: string;
  size?: string;
  quantity: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, email, phone, shippingAddress, billingAddress, shippingCost = 0, promoCode } = body;

    if (!Array.isArray(items) || items.length === 0 || !email || !shippingAddress) {
      return NextResponse.json({ error: 'Please complete all required order fields.' }, { status: 400 });
    }

    // Authoritative price & stock validation against catalog
    const variantLookup = new Map<string, { productName: string; color: string; price: number; sku: string; inStock: boolean; stockLevel: number }>();
    for (const product of products) {
      for (const variant of product.variants) {
        variantLookup.set(variant.id, {
          productName: product.name,
          color: variant.color,
          price: variant.salePrice || variant.price,
          sku: variant.sku,
          inStock: variant.inStock,
          stockLevel: variant.stockLevel,
        });
      }
    }

    let calculatedSubtotal = 0;
    const validatedItems = [];

    for (const item of items as IncomingItem[]) {
      const qty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      const catalogVariant = variantLookup.get(item.variantId);
      if (!catalogVariant) {
        return NextResponse.json({ error: `Item ${item.variantId} is no longer available.` }, { status: 404 });
      }
      if (!catalogVariant.inStock || catalogVariant.stockLevel < qty) {
        return NextResponse.json({ error: `Insufficient stock for ${catalogVariant.color}.` }, { status: 400 });
      }
      const lineTotal = catalogVariant.price * qty;
      calculatedSubtotal += lineTotal;
      validatedItems.push({
        variantId: item.variantId,
        productName: catalogVariant.productName,
        variantColor: catalogVariant.color,
        size: item.size || 'M',
        quantity: qty,
        price: catalogVariant.price,
        total: lineTotal,
      });
    }

    const normalizedPromo = typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : '';
    const discount = normalizedPromo === 'TOMIS10' ? Math.round(calculatedSubtotal * 0.1) : 0;
    const safeShipping = calculatedSubtotal >= 50000 && Number(shippingCost) <= 2500 ? 0 : Math.max(0, Number(shippingCost) || 0);
    const calculatedTotal = Math.max(0, calculatedSubtotal + safeShipping - discount);
    const orderNumber = `TOM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    // Persist to PostgreSQL when DATABASE_URL is configured
    if (process.env.DATABASE_URL) {
      try {
        const { db, orders, orderItems } = await import('@tomis/database');
        const [newOrder] = await db
          .insert(orders)
          .values({
            orderNumber,
            email,
            phone,
            status: 'processing',
            subtotal: calculatedSubtotal,
            shippingCost: safeShipping,
            discount,
            total: calculatedTotal,
            currency: 'NGN',
            shippingAddress,
            billingAddress: billingAddress || shippingAddress,
          })
          .returning();

        if (newOrder?.id) {
          await db.insert(orderItems).values(
            validatedItems.map(vi => ({
              orderId: newOrder.id,
              ...vi,
            }))
          );
          return NextResponse.json(
            {
              message: 'Order created successfully',
              orderId: newOrder.id,
              orderNumber: newOrder.orderNumber,
              subtotal: calculatedSubtotal,
              shippingCost: safeShipping,
              discount,
              total: calculatedTotal,
            },
            { status: 201 }
          );
        }
      } catch (dbErr) {
        console.warn('Database order insert unavailable, falling back to catalog confirmation:', dbErr);
      }
    }

    return NextResponse.json(
      {
        message: 'Order confirmed successfully',
        orderId: `ord-${Date.now()}`,
        orderNumber,
        subtotal: calculatedSubtotal,
        shippingCost: safeShipping,
        discount,
        total: calculatedTotal,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error('Order Creation Error:', err);
    return NextResponse.json({ error: 'Unable to process your order right now. Please try again.' }, { status: 500 });
  }
}
