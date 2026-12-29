import { NextRequest, NextResponse } from 'next/server';
import { calculateAuthoritativeOrderTotals } from '@/lib/pricing';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      items,
      email,
      phone,
      shippingAddress,
      billingAddress,
      deliveryOption = 'lagos-standard',
      promoCode,
      paymentMethod = 'flutterwave',
    } = body;

    if (!Array.isArray(items) || items.length === 0 || !email || !shippingAddress) {
      return NextResponse.json({ error: 'Please complete all required order fields.' }, { status: 400 });
    }

    const totals = calculateAuthoritativeOrderTotals(items, deliveryOption, promoCode);
    if ('error' in totals) {
      return NextResponse.json({ error: totals.error }, { status: totals.status });
    }

    const {
      items: validatedItems,
      subtotal: calculatedSubtotal,
      shipping: safeShipping,
      discount,
      appliedPromo: normalizedPromo,
      total: calculatedTotal,
    } = totals;
    const orderNumber = `TOM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
    if (hasDb) {
      try {
        const { db, orders, orderItems, productVariants, ensureDatabaseSchema } = await import('@tomis/database');
        const { inArray } = await import('drizzle-orm');
        await ensureDatabaseSchema();

        const [newOrder] = await db
          .insert(orders)
          .values({
            orderNumber,
            email,
            phone,
            status: paymentMethod === 'pay-on-delivery' ? 'processing' : 'pending',
            subtotal: calculatedSubtotal,
            shippingCost: safeShipping,
            discount,
            total: calculatedTotal,
            currency: 'NGN',
            shippingAddress,
            billingAddress: billingAddress || shippingAddress,
            notes: JSON.stringify({
              paymentMethod,
              deliveryOption,
              promoCode: normalizedPromo || null,
              items: validatedItems,
            }),
          })
          .returning();

        if (newOrder?.id) {
          // Insert normalized order_items when matching SKU rows exist in product_variants
          try {
            const skus = validatedItems.map(v => v.sku);
            const dbVariants = await db
              .select({ id: productVariants.id, sku: productVariants.sku })
              .from(productVariants)
              .where(inArray(productVariants.sku, skus));

            const skuToUuid = new Map(dbVariants.map(row => [row.sku, row.id]));
            const insertableItems = validatedItems
              .filter(vi => skuToUuid.has(vi.sku))
              .map(vi => ({
                orderId: newOrder.id,
                variantId: skuToUuid.get(vi.sku)!,
                productName: vi.productName,
                variantColor: vi.variantColor,
                size: vi.size,
                quantity: vi.quantity,
                price: vi.price,
                total: vi.total,
              }));

            if (insertableItems.length > 0) {
              await db.insert(orderItems).values(insertableItems);
            }
          } catch (itemsErr) {
            console.warn('Skipping normalized order_items insert (items preserved on order.notes):', itemsErr);
          }

          return NextResponse.json(
            {
              message: 'Order created successfully',
              orderId: newOrder.id,
              orderNumber: newOrder.orderNumber,
              subtotal: calculatedSubtotal,
              shippingCost: safeShipping,
              discount,
              total: calculatedTotal,
              persisted: true,
            },
            { status: 201 }
          );
        }
      } catch (dbErr) {
        console.warn('Database order insert unavailable, falling back to catalog order reference:', dbErr);
      }
    }

    return NextResponse.json(
      {
        message: 'Order created successfully',
        orderId: `ord-${Date.now()}`,
        orderNumber,
        subtotal: calculatedSubtotal,
        shippingCost: safeShipping,
        discount,
        total: calculatedTotal,
        persisted: false,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error('Order Creation Error:', err);
    return NextResponse.json({ error: 'Unable to process your order right now. Please try again.' }, { status: 500 });
  }
}
