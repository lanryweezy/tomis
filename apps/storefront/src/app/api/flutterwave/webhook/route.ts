import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const FLUTTERWAVE_BASE_URL = 'https://api.flutterwave.com/v3';

function hashesMatch(expected: string, received: string | null) {
  if (!received) return false;
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(received, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  try {
    const secretHash = process.env.FLUTTERWAVE_WEBHOOK_HASH || process.env.FLW_SECRET_HASH || '';
    const flwSecretKey = process.env.FLUTTERWAVE_SECRET_KEY || process.env.FLW_SECRET_KEY || '';

    if (secretHash) {
      const signature = request.headers.get('verif-hash');
      if (!hashesMatch(secretHash, signature)) {
        return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 });
      }
    }

    const payload = await request.json();
    const event = payload?.event;
    const txData = payload?.data;

    if (event === 'charge.completed' && txData?.id && txData?.status === 'successful') {
      // Re-verify directly with Flutterwave before marking paid
      if (flwSecretKey) {
        const verifyRes = await fetch(`${FLUTTERWAVE_BASE_URL}/transactions/${encodeURIComponent(String(txData.id))}/verify`, {
          headers: { Authorization: `Bearer ${flwSecretKey}` },
        });
        const verified = await verifyRes.json();
        if (!verifyRes.ok || verified?.data?.status !== 'successful') {
          return NextResponse.json({ error: 'Transaction verification mismatch' }, { status: 400 });
        }
      }

      const txRef = typeof txData.tx_ref === 'string' ? txData.tx_ref : undefined;
      const orderNumber =
        typeof payload?.meta_data?.orderNumber === 'string'
          ? payload.meta_data.orderNumber
          : typeof txData?.meta?.orderNumber === 'string'
            ? txData.meta.orderNumber
            : txRef && txRef.startsWith('TOM-FLW-')
              ? txRef.split('-').slice(2, 4).join('-')
              : undefined;

      const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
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
          if (txRef) {
            await db
              .update(payments)
              .set({ status: 'completed', updatedAt: new Date() })
              .where(eq(payments.providerReference, txRef));
          }
        } catch (dbErr) {
          console.warn('Flutterwave webhook DB update skipped:', dbErr);
        }
      }

      try {
        const { sendVerifiedTransactionEmails } = await import('@/lib/email');
        await sendVerifiedTransactionEmails({
          orderNumber,
          customerEmail: txData.customer?.email || '',
          customerName: txData.customer?.name || 'Valued Client',
          amount: Number(txData.amount || 0),
          provider: 'Flutterwave',
          reference: txRef || String(txData.id),
          channel: txData.payment_type,
        });
      } catch (emailErr) {
        console.warn('Flutterwave webhook email skipped:', emailErr);
      }
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Flutterwave webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
