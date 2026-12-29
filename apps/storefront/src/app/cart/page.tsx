'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { products, formatPrice } from '@/data/products';
import { StoreProductCard } from '@/components/StoreProductCard';

const FREE_SHIPPING_THRESHOLD = 50000;

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, itemCount } = useCart();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 2500;
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const total = subtotal + shipping;

  const inCartIds = new Set(items.map(i => i.productId));
  const recommendations = products.filter(p => !inCartIds.has(p.id)).slice(0, 4);

  return (
    <div style={{ padding: 'clamp(2rem, 5vw, 3.75rem) 0 5rem' }}>
      <div className="container">
        <div style={{ marginBottom: '2.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="section-eyebrow">Shopping Bag</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Your Bag {itemCount > 0 ? `(${itemCount})` : ''}
            </h1>
          </div>
          <Link href="/shop" className="btn-text">CONTINUE SHOPPING →</Link>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)', marginBottom: '4rem' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.6rem' }}>Your bag is currently empty</p>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', margin: '0 auto 1.75rem', fontSize: '0.92rem' }}>
              Explore 13 refined colourways of the signature Lagos-crafted Half-Collar Shirt.
            </p>
            <Link href="/shop" className="btn-accent">EXPLORE THE COLLECTION →</Link>
          </div>
        ) : (
          <div className="cart-layout" style={{ marginBottom: '4.5rem' }}>
            {/* Items List */}
            <div style={{ borderTop: '1px solid var(--border)' }}>
              {items.map(item => {
                const href = item.slug ? `/products/${item.slug}` : '/shop';
                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '1.25rem',
                      padding: '1.5rem 0',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <Link
                      href={href}
                      style={{
                        width: '6.25rem',
                        height: '8rem',
                        backgroundColor: 'var(--bg-elevated)',
                        overflow: 'hidden',
                        flexShrink: 0,
                        position: 'relative',
                        display: 'block',
                      }}
                    >
                      <Image src={item.image} alt={`${item.color} ${item.name}`} fill sizes="6.25rem" style={{ objectFit: 'cover' }} />
                    </Link>

                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                        <div>
                          <Link href={href} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600, fontSize: '1.05rem' }}>
                            {item.name}
                          </Link>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.3rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                            <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: item.colorCode, border: '1px solid var(--border-strong)' }} />
                            <span>{item.color}</span>
                            <span>·</span>
                            <span>Size {item.size}</span>
                          </div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                            {formatPrice(item.price)} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.color} ${item.name} from bag`}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem', padding: '0.25rem' }}
                        >
                          Remove
                        </button>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem' }}>
                        <div role="group" aria-label={`Quantity for ${item.color} ${item.name}`} style={{ display: 'flex', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.color} ${item.name}`}
                            style={{ width: '2.25rem', height: '2.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1rem' }}
                          >
                            −
                          </button>
                          <span aria-live="polite" style={{ width: '2.25rem', height: '2.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.88rem', fontWeight: 600 }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.color} ${item.name}`}
                            style={{ width: '2.25rem', height: '2.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1rem' }}
                          >
                            +
                          </button>
                        </div>
                        <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary Card */}
            <aside style={{ padding: '1.75rem', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)', position: 'sticky', top: '5.5rem' }}>
              <h2 style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Order Summary
              </h2>

              {/* Free Shipping Meter */}
              <div style={{ padding: '0.9rem', backgroundColor: 'var(--bg-elevated)', marginBottom: '1.25rem' }}>
                <p style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
                  {amountToFreeShipping > 0
                    ? `Add ${formatPrice(amountToFreeShipping)} more for Free Lagos Delivery`
                    : '✓ Free Lagos Delivery unlocked!'}
                </p>
                <div role="progressbar" aria-valuenow={freeShippingProgress} aria-valuemin={0} aria-valuemax={100} style={{ height: '4px', backgroundColor: 'var(--border-strong)' }}>
                  <div style={{ width: `${freeShippingProgress}%`, height: '100%', backgroundColor: amountToFreeShipping === 0 ? 'var(--color-success)' : 'var(--accent)', transition: 'width 0.3s ease' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Estimated Shipping</span>
                  <span style={{ color: shipping === 0 ? 'var(--color-success)' : 'var(--text-primary)', fontWeight: shipping === 0 ? 600 : 400 }}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1.25rem 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 600 }}>Estimated Total</span>
                <span style={{ fontSize: '1.35rem', fontWeight: 700 }}>{formatPrice(total)}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Link href="/checkout" className="btn-accent" style={{ width: '100%' }}>
                  PROCEED TO CHECKOUT →
                </Link>
                <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  Have a code? Apply <strong>TOMIS10</strong> at checkout for 10% off.
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Complete Your Rotation Upsell */}
        {recommendations.length > 0 && (
          <section style={{ paddingTop: '2.5rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="section-eyebrow">Complete Your Rotation</span>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}>PAIR ANOTHER COLOUR</h2>
              </div>
              <Link href="/shop" className="btn-text">VIEW ALL {products.length} →</Link>
            </div>
            <div className="product-grid">
              {recommendations.map(product => (
                <StoreProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
