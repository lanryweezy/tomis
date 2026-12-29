'use client';

import { useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import { products, formatPrice } from '@/data/products';
import { useToast } from '@/components/ui/Toast';

const FREE_SHIPPING_THRESHOLD = 50000;

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, addItem, subtotal, itemCount } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, closeCart]);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const upsellProduct = useMemo(() => {
    const inBagIds = new Set(items.map(i => i.productId));
    return products.find(p => !inBagIds.has(p.id)) || products[0];
  }, [items]);

  const handleQuickAddUpsell = () => {
    const v = upsellProduct.variants[0];
    addItem(
      {
        variantId: v.id,
        productId: upsellProduct.id,
        slug: upsellProduct.slug,
        name: upsellProduct.name,
        color: v.color,
        colorCode: v.colorCode,
        size: 'M',
        price: v.price,
        quantity: 1,
        image: v.images[0]?.src || '',
      },
      { openDrawer: true }
    );
    toast(`${v.color} (Size M) added to your bag`, 'success');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, zIndex: 1800 }}
        >
          <div
            onClick={closeCart}
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(10, 12, 16, 0.52)', backdropFilter: 'blur(4px)' }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '430px',
              backgroundColor: 'var(--bg)',
              color: 'var(--text-primary)',
              borderLeft: '1px solid var(--border-strong)',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-24px 0 60px rgba(0, 0, 0, 0.2)',
            }}
          >
            {/* Header */}
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', lineHeight: 1.1 }}>
                  Your Bag <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>({itemCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                style={{
                  width: '2.25rem',
                  height: '2.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border)',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M6 6l12 12M6 18L18 6" />
                </svg>
              </button>
            </div>

            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div style={{ padding: '0.9rem 1.5rem', backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '0.45rem' }}>
                  {remainingForFreeShipping > 0
                    ? `Add ${formatPrice(remainingForFreeShipping)} more to unlock Free Lagos Delivery`
                    : '✓ Free Lagos Delivery unlocked!'}
                </p>
                <div
                  role="progressbar"
                  aria-valuenow={freeShippingProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Free shipping progress"
                  style={{ height: '4px', width: '100%', backgroundColor: 'var(--border-strong)', overflow: 'hidden' }}
                >
                  <div
                    style={{
                      width: `${freeShippingProgress}%`,
                      height: '100%',
                      backgroundColor: remainingForFreeShipping === 0 ? 'var(--color-success)' : 'var(--accent)',
                      transition: 'width 0.35s ease',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                  <div
                    style={{
                      width: '3.5rem',
                      height: '3.5rem',
                      margin: '0 auto 1.25rem',
                      borderRadius: '50%',
                      backgroundColor: 'var(--bg-elevated)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                  </div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.5rem' }}>Your bag is empty</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
                    Discover 13 refined colourways of our signature Lagos-crafted Half-Collar Shirt.
                  </p>
                  <Link href="/shop" onClick={closeCart} className="btn-primary" style={{ width: '100%' }}>
                    EXPLORE THE COLLECTION →
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {items.map(item => {
                    const href = item.slug ? `/products/${item.slug}` : `/shop?color=${item.color.toLowerCase()}`;
                    return (
                      <div key={item.id} style={{ display: 'flex', gap: '1rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border)' }}>
                        <Link
                          href={href}
                          onClick={closeCart}
                          style={{
                            width: '5rem',
                            height: '6.5rem',
                            position: 'relative',
                            backgroundColor: 'var(--bg-elevated)',
                            flexShrink: 0,
                            overflow: 'hidden',
                            display: 'block',
                          }}
                        >
                          <Image src={item.image} alt={`${item.color} ${item.name}`} fill sizes="5rem" style={{ objectFit: 'cover' }} />
                        </Link>
                        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                            <div>
                              <Link href={href} onClick={closeCart} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600, fontSize: '0.92rem' }}>
                                {item.name}
                              </Link>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.colorCode, border: '1px solid var(--border-strong)', display: 'inline-block' }} />
                                <span>{item.color}</span>
                                <span>·</span>
                                <span>Size {item.size}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.color} ${item.name}`}
                              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem', fontSize: '0.85rem' }}
                            >
                              ✕
                            </button>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                            <div role="group" aria-label={`Quantity for ${item.color} ${item.name}`} style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-strong)' }}>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                style={{ width: '1.85rem', height: '1.85rem', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.95rem' }}
                              >
                                −
                              </button>
                              <span style={{ minWidth: '1.85rem', textAlign: 'center', fontSize: '0.82rem', fontWeight: 500 }}>{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                                style={{ width: '1.85rem', height: '1.85rem', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.95rem' }}
                              >
                                +
                              </button>
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Smart Upsell when under Free Shipping */}
                  {remainingForFreeShipping > 0 && upsellProduct && (
                    <div style={{ padding: '1rem', backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.65rem' }}>
                        COMPLETE YOUR ROTATION · UNLOCK FREE DELIVERY
                      </p>
                      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                        <div style={{ width: '3.5rem', height: '4.5rem', position: 'relative', flexShrink: 0, backgroundColor: 'var(--bg-card)' }}>
                          <Image src={upsellProduct.variants[0].images[0].src} alt={upsellProduct.variants[0].color} fill sizes="3.5rem" style={{ objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{upsellProduct.variants[0].color} Half-Collar</p>
                          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{formatPrice(upsellProduct.variants[0].price)} · Size M</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleQuickAddUpsell}
                          style={{
                            padding: '0.5rem 0.85rem',
                            backgroundColor: 'var(--text-primary)',
                            color: 'var(--bg)',
                            border: 'none',
                            fontSize: '0.68rem',
                            fontWeight: 600,
                            letterSpacing: '0.12em',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          + ADD
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <span>Subtotal</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.05rem' }}>{formatPrice(subtotal)}</span>
                </div>
                <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Shipping and promo codes (try <strong>TOMIS10</strong>) calculated at checkout.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <Link href="/checkout" onClick={closeCart} className="btn-accent" style={{ width: '100%' }}>
                    PROCEED TO CHECKOUT →
                  </Link>
                  <Link href="/cart" onClick={closeCart} className="btn-secondary" style={{ width: '100%' }}>
                    VIEW FULL BAG
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
