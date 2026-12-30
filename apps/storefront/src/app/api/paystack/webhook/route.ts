import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

function signaturesMatch(expected: string, received: string | null) {
  if (!received || !/^[a-f0-9]{128}$/i.test(received)) return false;
  const expectedBuffer = Buffer.from(expected, 'hex');
  const receivedBuffer = Buffer.from(received, 'hex');
  return expectedBuffer.length === receivedBuffer.length && crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
}

export async function POST(request: NextRequest) {
  try {
    const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY || '';
    if (!paystackSecretKey) {
      return NextResponse.json({ error: 'Payment service is not configured.' }, { status: 503 });
    }

    const body = await request.text();
    const signature = request.headers.get('x-paystack-signature');
    const hash = crypto.createHmac('sha512', paystackSecretKey).update(body).digest('hex');
    if (!signaturesMatch(hash, signature)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    let event: {
      event?: unknown;
      data?: {
        reference?: unknown;
        amount?: unknown;
        channel?: unknown;
        customer?: { email?: unknown; first_name?: unknown; last_name?: unknown };
        metadata?: { orderNumber?: unknown; customerName?: unknown };
      };
    };
    try {
      event = JSON.parse(body);
    } catch {
      return NextResponse.json({ error: 'Invalid webhook payload.' }, { status: 400 });
    }

    if (typeof event.event !== 'string' || !event.data || typeof event.data.reference !== 'string') {
      return NextResponse.json({ error: 'Incomplete webhook payload.' }, { status: 400 });
    }

    const reference = event.data.reference;
    const orderNumber =
      typeof event.data.metadata?.orderNumber === 'string' ? event.data.metadata.orderNumber : undefined;
    const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);

    switch (event.event) {
      case 'charge.success':
        console.info('Paystack charge succeeded:', reference);
        if (hasDb) {
          try {
            const { db, orders, payments, ensureDatabaseSchema } = await import('@tomis/database');
            const { eq } = await import('drizzle-orm');
            await ensureDatabaseSchema();
            if (orderNumber) {
              await db
                .update(orders)
                .set({ status: 'paid', updatedAt: new Date() })
                .where(eq(orders.orderNumber, orderNumber));
            }
            await db
              .update(payments)
              .set({ status: 'completed', updatedAt: new Date() })
              .where(eq(payments.providerReference, reference));
          } catch (dbErr) {
            console.warn('Webhook DB update skipped:', dbErr);
          }
        }
        try {
          const { sendVerifiedTransactionEmails } = await import('@/lib/email');
          const customerName =
            [event.data.customer?.first_name, event.data.customer?.last_name].filter(Boolean).join(' ') ||
            (typeof event.data.metadata?.customerName === 'string' ? event.data.metadata.customerName : 'Valued Client');
          await sendVerifiedTransactionEmails({
            orderNumber,
            customerEmail: typeof event.data.customer?.email === 'string' ? event.data.customer.email : '',
            customerName,
            amount: Math.round(Number(event.data.amount || 0) / 100),
            provider: 'Paystack',
            reference,
            channel: typeof event.data.channel === 'string' ? event.data.channel : undefined,
          });
        } catch (emailErr) {
          console.warn('Paystack webhook email skipped:', emailErr);
        }
        break;
      case 'charge.failed':
        console.info('Paystack charge failed:', reference);
        if (hasDb) {
          try {
            const { db, payments } = await import('@tomis/database');
            const { eq } = await import('drizzle-orm');
            await db
              .update(payments)
              .set({ status: 'failed', updatedAt: new Date() })
              .where(eq(payments.providerReference, reference));
          } catch (dbErr) {
            console.warn('Webhook DB failure update skipped:', dbErr);
          }
        }
        break;
      default:
        console.info('Paystack event received:', event.event, reference);
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
