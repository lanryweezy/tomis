'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart, CartItem } from '@/hooks/useCart';
import { formatPrice } from '@/data/products';
import { nigerianStates } from '@/data/constants';
import { useToast } from '@/components/ui/Toast';
import { calculateShippingCost, evaluatePromoCode, FREE_SHIPPING_THRESHOLD } from '@/lib/pricing';
import { trackBeginCheckout, trackPurchase } from '@/lib/analytics';

type Step = 'address' | 'delivery' | 'payment' | 'confirmation';
type PaymentMethod = 'flutterwave' | 'paystack' | 'pay-on-delivery';

interface Address {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  country: string;
}

interface DeliveryOption {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
}

const deliveryOptions: DeliveryOption[] = [
  { id: 'lagos-standard', name: 'Lagos Standard', description: 'Mainland & Island courier delivery', price: 1500, estimatedDays: '1–2 working days' },
  { id: 'lagos-express', name: 'Lagos Same-Day Express', description: 'Same-day dispatch for orders placed before 2pm', price: 3000, estimatedDays: 'Same day' },
  { id: 'nationwide', name: 'Nationwide Standard', description: 'Tracked courier delivery across Nigeria', price: 2500, estimatedDays: '2–5 working days' },
  { id: 'nationwide-express', name: 'Nationwide Priority Air', description: 'Priority air courier to major cities', price: 5000, estimatedDays: '1–2 working days' },
];

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.78rem 0.95rem',
  border: '1px solid var(--border-strong)',
  backgroundColor: 'var(--bg-card)',
  color: 'var(--text-primary)',
  fontSize: '0.88rem',
  outline: 'none',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.66rem',
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--text-secondary)',
  marginBottom: '0.45rem',
};

export default function CheckoutPage() {
  const { items: cartItems, subtotal, clearCart, saveOrder } = useCart();
  const { toast } = useToast();

  const [step, setStep] = useState<Step>('address');
  const [address, setAddress] = useState<Address>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    state: 'Lagos',
    country: 'Nigeria',
  });
  const [selectedDelivery, setSelectedDelivery] = useState('lagos-standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('flutterwave');
  const [gatewayStatus, setGatewayStatus] = useState<{ flutterwave: boolean; paystack: boolean }>({
    flutterwave: true,
    paystack: true,
  });
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const [confirmedReceipt, setConfirmedReceipt] = useState<{
    orderNumber: string;
    total: number;
    estimatedDays: string;
    items: CartItem[];
    email: string;
  } | null>(null);

  // Detect configured live gateways so shoppers default to an active provider
  useEffect(() => {
    let active = true;
    fetch('/api/payments/config')
      .then(res => (res.ok ? res.json() : null))
      .then(cfg => {
        if (!active || !cfg) return;
        setGatewayStatus({ flutterwave: Boolean(cfg.flutterwave), paystack: Boolean(cfg.paystack) });
        if (cfg.flutterwave) {
          setPaymentMethod('flutterwave');
        } else if (cfg.paystack) {
          setPaymentMethod('paystack');
        }
      })
      .catch(() => {
        // keep default flutterwave
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (cartItems.length === 0) return;
    trackBeginCheckout(
      cartItems.map(i => ({
        id: i.variantId,
        name: i.name,
        color: i.color,
        size: i.size,
        price: i.price,
        quantity: i.quantity,
      })),
      subtotal
    );
  }, [cartItems, subtotal]);

  const { freeShipping, actualShipping, promoDiscount, total } = useMemo(() => {
    const shipping = calculateShippingCost(subtotal, selectedDelivery);
    const promo = appliedPromo ? evaluatePromoCode(appliedPromo, subtotal) : null;
    const discount = promo?.valid ? promo.discount : 0;
    return {
      freeShipping: subtotal >= FREE_SHIPPING_THRESHOLD,
      actualShipping: shipping,
      promoDiscount: discount,
      total: Math.max(0, subtotal + shipping - discount),
    };
  }, [selectedDelivery, subtotal, appliedPromo]);

  const handlePromoApply = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoCode.trim().toUpperCase();
    setPromoCode(normalized);
    const result = evaluatePromoCode(normalized, subtotal);
    if (result.valid && result.code) {
      setAppliedPromo(result.code);
      setPromoMessage(result.message);
      toast(result.message, 'success');
    } else {
      setAppliedPromo(null);
      setPromoMessage(result.message);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setPaymentError('Your bag is empty. Add a shirt before placing your order.');
      return;
    }
    setPaymentError(null);
    setIsProcessing(true);

    try {
      const deliveryMeta = deliveryOptions.find(d => d.id === selectedDelivery) || deliveryOptions[0];

      // 1. Create order in Supabase Postgres (when configured) + authoritative catalog total
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: address.email,
          phone: address.phone,
          items: cartItems.map(item => ({ variantId: item.variantId, size: item.size, quantity: item.quantity })),
          shippingAddress: address,
          billingAddress: address,
          deliveryOption: selectedDelivery,
          promoCode: appliedPromo || undefined,
          paymentMethod,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.orderNumber) {
        throw new Error(orderData.error || 'Order could not be created.');
      }

      const snapshotItems = [...cartItems];
      const confirmedTotal = orderData.total ?? total;
      const pendingOrderRecord = {
        orderNumber: orderData.orderNumber as string,
        createdAt: new Date().toISOString(),
        status: 'Confirmed' as const,
        items: snapshotItems,
        subtotal,
        shipping: actualShipping,
        discount: promoDiscount,
        total: confirmedTotal,
        deliveryMethod: deliveryMeta.name,
        estimatedDays: deliveryMeta.estimatedDays,
        customerEmail: address.email,
        customerName: `${address.firstName} ${address.lastName}`,
        shippingCity: address.city,
        shippingState: address.state,
      };

      // 2. Flutterwave V3 Checkout
      if (paymentMethod === 'flutterwave') {
        const flwRes = await fetch('/api/flutterwave/initialize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: address.email,
            phone: address.phone,
            name: `${address.firstName} ${address.lastName}`,
            items: cartItems.map(item => ({ variantId: item.variantId, size: item.size, quantity: item.quantity })),
            deliveryOption: selectedDelivery,
            promoCode: appliedPromo || undefined,
            redirect_url: `${window.location.origin}/checkout/verify?provider=flutterwave`,
            metadata: {
              orderId: orderData.orderId,
              orderNumber: orderData.orderNumber,
              customerName: `${address.firstName} ${address.lastName}`,
              phone: address.phone,
              shippingCity: address.city,
              shippingState: address.state,
            },
          }),
        });

        const flwData = await flwRes.json();
        if (!flwRes.ok || !flwData.data?.authorization_url) {
          throw new Error(
            flwData.error || 'Could not start Flutterwave checkout. Please try again or pick another payment method.'
          );
        }

        try {
          window.sessionStorage.setItem('tomis-pending-order', JSON.stringify(pendingOrderRecord));
        } catch {
          // ignore storage errors
        }

        window.location.href = flwData.data.authorization_url;
        return;
      }

      // 3. Paystack Checkout (kept fully intact)
      if (paymentMethod === 'paystack') {
        const paystackRes = await fetch('/api/paystack/initialize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: address.email,
            items: cartItems.map(item => ({ variantId: item.variantId, size: item.size, quantity: item.quantity })),
            deliveryOption: selectedDelivery,
            promoCode: appliedPromo || undefined,
            paymentMethod,
            callback_url: `${window.location.origin}/checkout/verify?provider=paystack`,
            metadata: {
              orderId: orderData.orderId,
              orderNumber: orderData.orderNumber,
              customerName: `${address.firstName} ${address.lastName}`,
              phone: address.phone,
              shippingCity: address.city,
              shippingState: address.state,
            },
          }),
        });

        const paystackData = await paystackRes.json();
        if (!paystackRes.ok || !paystackData.data?.authorization_url) {
          throw new Error(
            paystackData.error || 'Could not start Paystack checkout. Please try Flutterwave or Pay on Delivery.'
          );
        }

        try {
          window.sessionStorage.setItem('tomis-pending-order', JSON.stringify(pendingOrderRecord));
        } catch {
          // ignore storage errors
        }

        window.location.href = paystackData.data.authorization_url;
        return;
      }

      // 4. Pay on Delivery (Lagos)
      saveOrder(pendingOrderRecord);
      trackPurchase({
        orderNumber: orderData.orderNumber,
        total: confirmedTotal,
        paymentMethod: 'pay-on-delivery',
        items: snapshotItems.map(i => ({
          id: i.variantId,
          name: i.name,
          color: i.color,
          size: i.size,
          price: i.price,
          quantity: i.quantity,
        })),
      });
      setConfirmedReceipt({
        orderNumber: orderData.orderNumber,
        total: confirmedTotal,
        estimatedDays: deliveryMeta.estimatedDays,
        items: snapshotItems,
        email: address.email,
      });

      clearCart();
      setStep('confirmation');
      toast(`Order ${orderData.orderNumber} confirmed!`, 'success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : 'Unable to complete order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const steps: { id: Step; label: string; number: number }[] = [
    { id: 'address', label: 'Address', number: 1 },
    { id: 'delivery', label: 'Delivery', number: 2 },
    { id: 'payment', label: 'Payment', number: 3 },
  ];

  const submitLabel = (() => {
    if (isProcessing) {
      if (paymentMethod === 'flutterwave') return 'REDIRECTING TO FLUTTERWAVE…';
      if (paymentMethod === 'paystack') return 'REDIRECTING TO PAYSTACK…';
      return 'CONFIRMING ORDER…';
    }
    if (paymentMethod === 'flutterwave') return `PAY WITH FLUTTERWAVE · ${formatPrice(total)} →`;
    if (paymentMethod === 'paystack') return `PAY WITH PAYSTACK · ${formatPrice(total)} →`;
    return `CONFIRM ORDER · ${formatPrice(total)} →`;
  })();

  if (cartItems.length === 0 && step !== 'confirmation') {
    return (
      <section style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '540px', textAlign: 'center' }}>
          <span className="section-eyebrow">Checkout</span>
          <h1 className="section-title" style={{ fontSize: '2.25rem', marginBottom: '0.85rem' }}>Your bag is empty</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.94rem' }}>
            Add your favourite Half-Collar colourways to your bag before proceeding to checkout.
          </p>
          <Link href="/shop" className="btn-accent">EXPLORE THE COLLECTION →</Link>
        </div>
      </section>
    );
  }

  return (
    <section style={{ padding: 'clamp(2.5rem, 5vw, 3.75rem) 0 5rem' }}>
      <div className="container" style={{ maxWidth: '1120px' }}>
        {step !== 'confirmation' && (
          <nav aria-label="Checkout navigation" style={{ marginBottom: '1.75rem' }}>
            <Link href="/cart" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>
              ← Back to Bag
            </Link>
          </nav>
        )}

        {step !== 'confirmation' && (() => {
          const currentIdx = steps.findIndex(s => s.id === step);
          return (
            <ol
              aria-label="Checkout Progress"
              style={{ listStyle: 'none', display: 'flex', justifyContent: 'center', gap: 'clamp(1rem, 4vw, 2.5rem)', marginBottom: '2.75rem', flexWrap: 'wrap' }}
            >
              {steps.map((s, idx) => {
                const completed = currentIdx > idx;
                const active = step === s.id;
                return (
                  <li key={s.id} aria-current={active ? 'step' : undefined} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span
                      style={{
                        width: '2rem',
                        height: '2rem',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: active || completed ? 'var(--text-primary)' : 'var(--bg-elevated)',
                        color: active || completed ? 'var(--bg)' : 'var(--text-muted)',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                      }}
                    >
                      {completed ? '✓' : s.number}
                    </span>
                    <span style={{ fontSize: '0.78rem', fontWeight: active ? 600 : 400, color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {s.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          );
        })()}

        {step === 'confirmation' && confirmedReceipt ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ maxWidth: '620px', margin: '0 auto', textAlign: 'center', padding: 'clamp(2rem, 5vw, 3rem)', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
          >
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
            <span className="section-eyebrow">Order Confirmed</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', marginBottom: '0.65rem' }}>
              Thank You, {address.firstName || 'Guest'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '2rem' }}>
              Your Pay on Delivery order is confirmed. A confirmation receipt has been prepared for <strong>{confirmedReceipt.email}</strong>.
            </p>

            <div style={{ padding: '1.25rem', border: '1px solid var(--border)', backgroundColor: 'var(--bg)', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Order Reference</span>
                <strong style={{ letterSpacing: '0.08em' }}>{confirmedReceipt.orderNumber}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Estimated Delivery</span>
                <span>{confirmedReceipt.estimatedDays}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Destination</span>
                <span>{address.city}, {address.state}</span>
              </div>
              <div style={{ height: '1px', backgroundColor: 'var(--border)' }} />
              {confirmedReceipt.items.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                  <span>{item.color} {item.name} ({item.size}) × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div style={{ height: '1px', backgroundColor: 'var(--border)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
                <span>Total Due on Delivery</span>
                <span>{formatPrice(confirmedReceipt.total)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/account" className="btn-accent">VIEW ORDER IN ACCOUNT →</Link>
              <Link href="/shop" className="btn-secondary">CONTINUE SHOPPING</Link>
            </div>
          </motion.div>
        ) : (
          <div className="checkout-layout">
            <div>
              <AnimatePresence mode="wait">
                {step === 'address' && (
                  <motion.form
                    key="address"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    onSubmit={e => { e.preventDefault(); setStep('delivery'); }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                  >
                    <div>
                      <span className="section-eyebrow">Step 1 of 3</span>
                      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem' }}>Delivery Details</h1>
                    </div>

                    <div className="checkout-fields">
                      <div>
                        <label htmlFor="firstName" style={labelStyle}>First Name *</label>
                        <input id="firstName" name="firstName" autoComplete="given-name" required value={address.firstName} onChange={e => setAddress({ ...address, firstName: e.target.value })} style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="lastName" style={labelStyle}>Last Name *</label>
                        <input id="lastName" name="lastName" autoComplete="family-name" required value={address.lastName} onChange={e => setAddress({ ...address, lastName: e.target.value })} style={inputStyle} />
                      </div>
                    </div>

                    <div className="checkout-fields">
                      <div>
                        <label htmlFor="email" style={labelStyle}>Email *</label>
                        <input id="email" name="email" type="email" autoComplete="email" required value={address.email} onChange={e => setAddress({ ...address, email: e.target.value })} placeholder="you@example.com" style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="phone" style={labelStyle}>Phone Number *</label>
                        <input id="phone" name="phone" type="tel" autoComplete="tel" required value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} placeholder="+234 800 000 0000" style={inputStyle} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="address1" style={labelStyle}>Street Address *</label>
                      <input id="address1" name="address1" autoComplete="street-address" required value={address.address1} onChange={e => setAddress({ ...address, address1: e.target.value })} placeholder="House number and street name" style={inputStyle} />
                    </div>

                    <div>
                      <label htmlFor="address2" style={labelStyle}>Apartment, Estate, or Landmark (Optional)</label>
                      <input id="address2" name="address2" autoComplete="address-line2" value={address.address2} onChange={e => setAddress({ ...address, address2: e.target.value })} placeholder="e.g. Victoria Island, Lekki Phase 1" style={inputStyle} />
                    </div>

                    <div className="checkout-fields">
                      <div>
                        <label htmlFor="city" style={labelStyle}>City / LGA *</label>
                        <input id="city" name="city" autoComplete="address-level2" required value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="e.g. Lagos, Ikeja, Abuja" style={inputStyle} />
                      </div>
                      <div>
                        <label htmlFor="state" style={labelStyle}>State *</label>
                        <select id="state" name="state" autoComplete="address-level1" required value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} style={inputStyle}>
                          <option value="">Select state</option>
                          {nigerianStates.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <button type="submit" className="btn-accent" style={{ width: '100%', marginTop: '0.5rem' }}>
                      CONTINUE TO DELIVERY →
                    </button>
                  </motion.form>
                )}

                {step === 'delivery' && (
                  <motion.form
                    key="delivery"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    onSubmit={e => { e.preventDefault(); setStep('payment'); }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                  >
                    <div>
                      <span className="section-eyebrow">Step 2 of 3</span>
                      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem' }}>Delivery Method</h1>
                    </div>

                    <div role="radiogroup" aria-label="Delivery Method" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {deliveryOptions.map(option => {
                        const isFreeHere = freeShipping && (option.id === 'lagos-standard' || option.id === 'nationwide');
                        const selected = selectedDelivery === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setSelectedDelivery(option.id)}
                            style={{
                              width: '100%',
                              padding: '1.1rem 1.25rem',
                              border: selected ? '2px solid var(--text-primary)' : '1px solid var(--border-strong)',
                              backgroundColor: selected ? 'var(--bg-elevated)' : 'var(--bg-card)',
                              color: 'var(--text-primary)',
                              cursor: 'pointer',
                              textAlign: 'left',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '1rem',
                            }}
                          >
                            <div>
                              <p style={{ fontWeight: 600, fontSize: '0.94rem' }}>{option.name}</p>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{option.description}</p>
                            </div>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <p style={{ fontWeight: 700, fontSize: '0.92rem', color: isFreeHere ? 'var(--color-success)' : 'var(--text-primary)' }}>
                                {isFreeHere ? 'FREE' : formatPrice(option.price)}
                              </p>
                              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{option.estimatedDays}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {freeShipping && (
                      <div style={{ padding: '0.8rem 1rem', backgroundColor: 'var(--bg-elevated)', borderLeft: '3px solid var(--color-success)', fontSize: '0.82rem' }}>
                        ✓ Free standard shipping unlocked on orders over ₦50,000.
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '0.85rem', marginTop: '0.5rem' }}>
                      <button type="button" onClick={() => setStep('address')} className="btn-secondary">← BACK</button>
                      <button type="submit" className="btn-accent" style={{ flex: 1 }}>CONTINUE TO PAYMENT →</button>
                    </div>
                  </motion.form>
                )}

                {step === 'payment' && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}
                  >
                    <div>
                      <span className="section-eyebrow">Step 3 of 3</span>
                      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem' }}>Payment & Review</h1>
                    </div>

                    <div style={{ padding: '1.15rem', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                      <label htmlFor="promoCode" style={labelStyle}>Promo Code (Try TOMIS10)</label>
                      <form onSubmit={handlePromoApply} style={{ display: 'flex', gap: '0.5rem' }}>
                        <input
                          id="promoCode"
                          type="text"
                          value={promoCode}
                          onChange={e => setPromoCode(e.target.value)}
                          placeholder="Enter code (e.g. TOMIS10)"
                          style={{ ...inputStyle, flex: 1 }}
                        />
                        <button type="submit" className="btn-secondary" disabled={!promoCode.trim()} style={{ minHeight: 'auto', padding: '0 1.25rem' }}>
                          APPLY
                        </button>
                      </form>
                      {promoMessage && (
                        <p role="status" style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: appliedPromo ? 'var(--color-success)' : 'var(--color-error)', fontWeight: 500 }}>
                          {promoMessage}
                        </p>
                      )}
                    </div>

                    <div role="radiogroup" aria-label="Payment method" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <span style={labelStyle}>Payment Method</span>
                      {[
                        {
                          id: 'flutterwave' as PaymentMethod,
                          title: 'Flutterwave (Card, Bank Transfer & USSD)',
                          desc: 'Pay securely via Flutterwave using Visa, Mastercard, Verve, Bank Transfer, or USSD',
                          badge: gatewayStatus.flutterwave ? 'Recommended' : undefined,
                        },
                        {
                          id: 'paystack' as PaymentMethod,
                          title: 'Paystack (Card, USSD & Transfer)',
                          desc: 'Alternative encrypted checkout via Paystack',
                          badge: !gatewayStatus.flutterwave && gatewayStatus.paystack ? 'Active' : undefined,
                        },
                        {
                          id: 'pay-on-delivery' as PaymentMethod,
                          title: 'Pay on Delivery (Lagos)',
                          desc: 'Pay by card or bank transfer when your courier arrives',
                        },
                      ].map(m => {
                        const active = paymentMethod === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setPaymentMethod(m.id)}
                            style={{
                              width: '100%',
                              padding: '0.95rem 1.15rem',
                              border: active ? '2px solid var(--text-primary)' : '1px solid var(--border-strong)',
                              backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-card)',
                              color: 'var(--text-primary)',
                              textAlign: 'left',
                              cursor: 'pointer',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                              <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{m.title}</p>
                              {m.badge && (
                                <span style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                                  {m.badge}
                                </span>
                              )}
                            </div>
                            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{m.desc}</p>
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ padding: '1rem 1.15rem', backgroundColor: 'var(--bg-elevated)', fontSize: '0.84rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                      <div>
                        <p style={{ fontSize: '0.66rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                          Delivering To
                        </p>
                        <p style={{ fontWeight: 600 }}>{address.firstName} {address.lastName}</p>
                        <p style={{ color: 'var(--text-secondary)' }}>{address.address1}, {address.city}, {address.state}</p>
                        <p style={{ color: 'var(--text-secondary)' }}>{address.phone}</p>
                      </div>
                      <button type="button" onClick={() => setStep('address')} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}>
                        Edit
                      </button>
                    </div>

                    <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {paymentError && (
                        <p role="alert" style={{ color: 'var(--color-error)', fontSize: '0.85rem', fontWeight: 500 }}>
                          {paymentError}
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: '0.85rem' }}>
                        <button type="button" onClick={() => setStep('delivery')} className="btn-secondary">← BACK</button>
                        <button type="submit" disabled={isProcessing} className="btn-accent" style={{ flex: 1 }}>
                          {submitLabel}
                        </button>
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                        Secured by Flutterwave & Paystack · 256-bit SSL encrypted · 14-day free exchanges included.
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <aside style={{ padding: '1.5rem', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)', position: 'sticky', top: '5.5rem' }}>
              <h2 style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1.15rem' }}>
                Order Summary ({cartItems.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.25rem' }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div style={{ width: '3.75rem', height: '4.75rem', backgroundColor: 'var(--bg-elevated)', position: 'relative', flexShrink: 0, overflow: 'hidden' }}>
                      <Image src={item.image} alt={`${item.color} ${item.name}`} fill sizes="4rem" style={{ objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.name}</p>
                      <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        {item.color} · Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '0.86rem' }}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1rem 0' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                  <span style={{ color: actualShipping === 0 ? 'var(--color-success)' : 'var(--text-primary)', fontWeight: actualShipping === 0 ? 600 : 400 }}>
                    {actualShipping === 0 ? 'FREE' : formatPrice(actualShipping)}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-success)', fontWeight: 500 }}>
                    <span>Promo ({appliedPromo})</span>
                    <span>−{formatPrice(promoDiscount)}</span>
                  </div>
                )}
              </div>

              <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1rem 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 600 }}>Total</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 700 }}>{formatPrice(total)}</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
