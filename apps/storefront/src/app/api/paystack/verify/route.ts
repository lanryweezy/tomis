import { NextRequest, NextResponse } from 'next/server';

const PAYSTACK_BASE_URL = 'https://api.paystack.co';

export async function GET(request: NextRequest) {
  try {
    const paystackSecretKey = process.env.PAYSTACK_SECRET_KEY || '';
    if (!paystackSecretKey) {
      return NextResponse.json(
        { error: 'Paystack is not configured on this server (missing PAYSTACK_SECRET_KEY).' },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const reference = searchParams.get('reference') || searchParams.get('trxref');

    if (!reference) {
      return NextResponse.json({ error: 'Payment reference is required.' }, { status: 400 });
    }

    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${paystackSecretKey}`,
      },
    });

    const data = await response.json();

    if (!response.ok || !data.status || !data.data) {
      return NextResponse.json({ error: data.message || 'Payment verification failed.' }, { status: 400 });
    }

    const transaction = data.data;
    const amountInNaira = Math.round(Number(transaction.amount || 0) / 100);
    const orderNumber =
      typeof transaction.metadata?.orderNumber === 'string'
        ? transaction.metadata.orderNumber
        : undefined;

    // Mark order & payment as paid in Supabase/Postgres when verified
    const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
    if (hasDb && transaction.status === 'success') {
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
        console.warn('Could not update paid status in database:', dbErr);
      }
    }

    if (transaction.status === 'success') {
      try {
        const { sendVerifiedTransactionEmails } = await import('@/lib/email');
        await sendVerifiedTransactionEmails({
          orderNumber,
          customerEmail: transaction.customer?.email || '',
          customerName:
            [transaction.customer?.first_name, transaction.customer?.last_name].filter(Boolean).join(' ') ||
            transaction.metadata?.customerName ||
            'Valued Client',
          amount: amountInNaira,
          provider: 'Paystack',
          reference: transaction.reference || reference,
          channel: transaction.channel,
        });
      } catch (emailErr) {
        console.warn('Paystack confirmation email warning:', emailErr);
      }
    }

    return NextResponse.json({
      status: true,
      data: {
        reference: transaction.reference,
        orderNumber,
        amount: amountInNaira,
        currency: transaction.currency || 'NGN',
        status: transaction.status,
        paidAt: transaction.paid_at,
        channel: transaction.channel,
        customer: {
          email: transaction.customer?.email || '',
          name: [transaction.customer?.first_name, transaction.customer?.last_name].filter(Boolean).join(' '),
        },
        metadata: transaction.metadata,
      },
    });
  } catch (error) {
    console.error('Paystack verification error:', error);
    return NextResponse.json({ error: 'Unable to verify payment right now.' }, { status: 500 });
  }
}
