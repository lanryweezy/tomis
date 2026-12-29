import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/data/products';

interface IncomingItem {
  variantId: string;
  size?: string;
  quantity: number;
}

const deliveryPrices: Record<string, number> = {
  'lagos-standard': 1500,
  'lagos-express': 3000,
  nationwide: 2500,
  'nationwide-express': 5000,
};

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
      paymentMethod = 'paystack',
    } = body;

    if (!Array.isArray(items) || items.length === 0 || !email || !shippingAddress) {
      return NextResponse.json({ error: 'Please complete all required order fields.' }, { status: 400 });
    }

    const variantLookup = new Map<
      string,
      { productName: string; color: string; price: number; sku: string; inStock: boolean; stockLevel: number }
    >();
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
        sku: catalogVariant.sku,
        productName: catalogVariant.productName,
        variantColor: catalogVariant.color,
        size: item.size || 'M',
        quantity: qty,
        price: catalogVariant.price,
        total: lineTotal,
      });
    }

    const baseShipping = deliveryPrices[String(deliveryOption)] ?? 1500;
    const isFreeEligible =
      calculatedSubtotal >= 50000 && (deliveryOption === 'lagos-standard' || deliveryOption === 'nationwide');
    const safeShipping = isFreeEligible ? 0 : baseShipping;

    const normalizedPromo = typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : '';
    const discount = normalizedPromo === 'TOMIS10' ? Math.round(calculatedSubtotal * 0.1) : 0;
    const calculatedTotal = Math.max(0, calculatedSubtotal + safeShipping - discount);
    const orderNumber = `TOM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
    if (hasDb) {
      try {
        const { db, orders, orderItems, productVariants } = await import('@tomis/database');
        const { inArray } = await import('drizzle-orm');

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
