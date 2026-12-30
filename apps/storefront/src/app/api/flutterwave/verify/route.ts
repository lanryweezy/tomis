import { NextRequest, NextResponse } from 'next/server';

const FLUTTERWAVE_BASE_URL = 'https://api.flutterwave.com/v3';

export async function GET(request: NextRequest) {
  try {
    const flwSecretKey = process.env.FLUTTERWAVE_SECRET_KEY || process.env.FLW_SECRET_KEY || '';
    if (!flwSecretKey) {
      return NextResponse.json(
        { error: 'Flutterwave is not configured on this server (missing FLUTTERWAVE_SECRET_KEY).' },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const transactionId = searchParams.get('transaction_id');
    const txRef = searchParams.get('tx_ref') || searchParams.get('reference');

    if (!transactionId && !txRef) {
      return NextResponse.json({ error: 'Transaction ID or tx_ref is required.' }, { status: 400 });
    }

    const verifyUrl = transactionId
      ? `${FLUTTERWAVE_BASE_URL}/transactions/${encodeURIComponent(transactionId)}/verify`
      : `${FLUTTERWAVE_BASE_URL}/transactions/verify_by_reference?tx_ref=${encodeURIComponent(txRef!)}`;

    const response = await fetch(verifyUrl, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${flwSecretKey}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    if (!response.ok || data.status !== 'success' || !data.data) {
      return NextResponse.json({ error: data.message || 'Flutterwave verification failed.' }, { status: 400 });
    }

    const tx = data.data;
    const isSuccessful = tx.status === 'successful';
    const orderNumber =
      typeof tx.meta?.orderNumber === 'string'
        ? tx.meta.orderNumber
        : typeof tx.tx_ref === 'string' && tx.tx_ref.startsWith('TOM-FLW-')
          ? tx.tx_ref.split('-').slice(2, 4).join('-')
          : undefined;

    const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
    if (hasDb && isSuccessful) {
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

        if (typeof tx.tx_ref === 'string') {
          await db
            .update(payments)
            .set({ status: 'completed', updatedAt: new Date() })
            .where(eq(payments.providerReference, tx.tx_ref));
        }
      } catch (dbErr) {
        console.warn('Could not update Flutterwave paid status in database:', dbErr);
      }
    }

    if (isSuccessful) {
      try {
        const { sendVerifiedTransactionEmails } = await import('@/lib/email');
        await sendVerifiedTransactionEmails({
          orderNumber,
          customerEmail: tx.customer?.email || '',
          customerName: tx.customer?.name || tx.meta?.customerName || 'Valued Client',
          amount: Number(tx.amount || 0),
          provider: 'Flutterwave',
          reference: tx.tx_ref || String(tx.id),
          channel: tx.payment_type,
        });
      } catch (emailErr) {
        console.warn('Flutterwave confirmation email warning:', emailErr);
      }
    }

    return NextResponse.json({
      status: true,
      data: {
        provider: 'flutterwave',
        reference: tx.tx_ref || String(tx.id),
        transactionId: tx.id,
        orderNumber,
        amount: Number(tx.amount || 0),
        currency: tx.currency || 'NGN',
        status: isSuccessful ? 'success' : tx.status,
        paidAt: tx.created_at,
        channel: tx.payment_type,
        customer: {
          email: tx.customer?.email || '',
          name: tx.customer?.name || '',
        },
        metadata: tx.meta,
      },
    });
  } catch (error) {
    console.error('Flutterwave verification error:', error);
    return NextResponse.json({ error: 'Unable to verify Flutterwave payment right now.' }, { status: 500 });
  }
}
