'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart, SavedOrder } from '@/hooks/useCart';
import { formatPrice } from '@/data/products';
import { trackPurchase } from '@/lib/analytics';

interface VerificationResult {
  provider: 'flutterwave' | 'paystack';
  status: string;
  reference: string;
  orderNumber?: string;
  amount: number;
  currency: string;
  paidAt?: string;
  channel?: string;
}

function CheckoutVerifyContent() {
  const searchParams = useSearchParams();
  const providerParam = searchParams.get('provider');
  const flwStatus = searchParams.get('status');
  const transactionId = searchParams.get('transaction_id');
  const txRef = searchParams.get('tx_ref');
  const paystackRef = searchParams.get('reference') || searchParams.get('trxref');

  const isFlutterwave = providerParam === 'flutterwave' || Boolean(transactionId) || Boolean(txRef);
  const reference = isFlutterwave ? (txRef || transactionId) : paystackRef;
  const isCancelled = flwStatus === 'cancelled';

  const { clearCart, saveOrder } = useCart();

  const [state, setState] = useState<'loading' | 'success' | 'error'>(
    isCancelled || !reference ? 'error' : 'loading'
  );
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState(
    isCancelled
      ? 'Payment was cancelled before completion. Your items are still in your bag.'
      : !reference
        ? 'No payment reference was provided.'
        : ''
  );

  useEffect(() => {
    if (isCancelled || !reference) return;

    let cancelled = false;
    const verifyEndpoint = isFlutterwave
      ? transactionId
        ? `/api/flutterwave/verify?transaction_id=${encodeURIComponent(transactionId)}`
        : `/api/flutterwave/verify?tx_ref=${encodeURIComponent(reference)}`
      : `/api/paystack/verify?reference=${encodeURIComponent(reference)}`;

    fetch(verifyEndpoint)
      .then(async response => {
        const payload = await response.json();
        if (!response.ok || payload.data?.status !== 'success') {
          throw new Error(payload.error || 'Payment could not be verified.');
        }
        return {
          ...payload.data,
          provider: isFlutterwave ? 'flutterwave' : 'paystack',
        } as VerificationResult;
      })
      .then(data => {
        if (cancelled) return;
        setResult(data);
        setState('success');
        clearCart();

        let trackedItems: { id: string; name: string; color?: string; size?: string; price: number; quantity?: number }[] = [];
        let resolvedOrderNum = data.orderNumber || data.reference;
        let resolvedAmount = data.amount;

        try {
          const pendingRaw = window.sessionStorage.getItem('tomis-pending-order');
          if (pendingRaw) {
            const pending = JSON.parse(pendingRaw) as SavedOrder;
            resolvedOrderNum = data.orderNumber || pending.orderNumber;
            resolvedAmount = data.amount || pending.total;
            trackedItems = pending.items.map(i => ({
              id: i.variantId,
              name: i.name,
              color: i.color,
              size: i.size,
              price: i.price,
              quantity: i.quantity,
            }));
            saveOrder({
              ...pending,
              orderNumber: resolvedOrderNum,
              total: resolvedAmount,
              status: 'Confirmed',
            });
            window.sessionStorage.removeItem('tomis-pending-order');
          }
        } catch {
          // ignore storage errors
        }

        trackPurchase({
          orderNumber: resolvedOrderNum,
          total: resolvedAmount,
          items: trackedItems,
          paymentMethod: data.provider,
        });
      })
      .catch(reason => {
        if (cancelled) return;
        setError(reason instanceof Error ? reason.message : 'Payment could not be verified.');
        setState('error');
      });

    return () => {
      cancelled = true;
    };
  }, [clearCart, saveOrder, reference, isFlutterwave, transactionId, isCancelled]);

  const providerLabel = isFlutterwave ? 'Flutterwave' : 'Paystack';

  return (
    <section style={{ padding: 'clamp(4rem, 10vw, 7rem) 0' }}>
      <div className="container" style={{ maxWidth: '620px', textAlign: 'center' }}>
        {state === 'loading' && (
          <div style={{ padding: '3rem 1.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
            <span className="section-eyebrow">{providerLabel} Verification</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '0.75rem' }}>
              Verifying Your Payment…
            </h1>
            <p aria-live="polite" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Please keep this window open while we confirm your transaction with {providerLabel}.
            </p>
          </div>
        )}

        {state === 'error' && (
          <div style={{ padding: '3rem 1.5rem', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}>
            <span className="section-eyebrow" style={{ color: 'var(--color-error)' }}>Payment Attention</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', marginBottom: '0.75rem' }}>
              {isCancelled ? 'Payment Cancelled' : 'Payment Needs Attention'}
            </h1>
            <p role="alert" style={{ color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
              {error}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginBottom: '2rem' }}>
              If funds were deducted, please email <strong>hello@tomis.ng</strong> with your reference{reference ? ` (${reference})` : ''}.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/checkout" className="btn-accent">RETURN TO CHECKOUT</Link>
              <Link href="/support" className="btn-secondary">CONTACT SUPPORT</Link>
            </div>
          </div>
        )}

        {state === 'success' && result && (
          <div style={{ padding: 'clamp(2rem, 5vw, 3rem)', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}>
            <div
              style={{
                width: '4.5rem',
                height: '4.5rem',
                borderRadius: '50%',
                backgroundColor: 'var(--color-success)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}
            >
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <span className="section-eyebrow">Payment Confirmed</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', marginBottom: '0.65rem' }}>
              Thank You for Your Order
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '2rem' }}>
              Your {result.provider === 'flutterwave' ? 'Flutterwave' : 'Paystack'} payment has been verified and your Tomis order is now being prepared in Lagos.
            </p>

            <div style={{ padding: '1.25rem', border: '1px solid var(--border)', backgroundColor: 'var(--bg)', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '2rem' }}>
              {result.orderNumber && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Order Number</span>
                  <strong>{result.orderNumber}</strong>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Payment Gateway</span>
                <span style={{ textTransform: 'capitalize' }}>{result.provider}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Reference</span>
                <span style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{result.reference}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', fontWeight: 700, paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                <span>Total Paid</span>
                <span>{formatPrice(result.amount)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/account" className="btn-accent">VIEW ORDER IN ACCOUNT →</Link>
              <Link href="/shop" className="btn-secondary">CONTINUE SHOPPING</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function CheckoutVerifyPage() {
  return (
    <Suspense
      fallback={
        <section style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
          <p>Verifying your payment…</p>
        </section>
      }
    >
      <CheckoutVerifyContent />
    </Suspense>
  );
}
