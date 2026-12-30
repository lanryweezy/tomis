'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { products, formatPrice } from '@/data/products';
import { useToast } from '@/components/ui/Toast';
import { createClient } from '@/lib/supabase/client';

type AccountTab = 'wishlist' | 'orders' | 'profile';

interface MemberProfile {
  name: string;
  email: string;
  preferredSize: string;
  city: string;
  authProvider?: 'supabase' | 'local';
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.78rem 0.95rem',
  border: '1px solid var(--border-strong)',
  backgroundColor: 'var(--bg-card)',
  color: 'var(--text-primary)',
  fontSize: '0.88rem',
  outline: 'none',
};

const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder') &&
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
);

export default function AccountPage() {
  const { wishlistIds, toggleWishlist, addItem, savedOrders } = useCart();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<AccountTab>('wishlist');
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [preferredSize, setPreferredSize] = useState('M');
  const [city, setCity] = useState('Lagos');

  useEffect(() => {
    let active = true;

    try {
      const saved = window.localStorage.getItem('tomis-member');
      if (saved) {
        const parsed = JSON.parse(saved) as MemberProfile;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate client-only member profile from localStorage after mount.
        setProfile(parsed);
        setPreferredSize(parsed.preferredSize || 'M');
        setCity(parsed.city || 'Lagos');
      }
    } catch {
      window.localStorage.removeItem('tomis-member');
    }

    if (isSupabaseConfigured) {
      const supabase = createClient();
      supabase.auth
        .getUser()
        .then(({ data }) => {
          if (!active || !data?.user) return;
          const user = data.user;
          const meta = (user.user_metadata || {}) as Record<string, string>;
          const hydrated: MemberProfile = {
            name: meta.full_name || user.email?.split('@')[0] || 'Tomis Member',
            email: user.email || '',
            preferredSize: meta.preferred_size || 'M',
            city: meta.city || 'Lagos',
            authProvider: 'supabase',
          };
          setProfile(hydrated);
          setPreferredSize(hydrated.preferredSize);
          setCity(hydrated.city);
          window.localStorage.setItem('tomis-member', JSON.stringify(hydrated));
        })
        .catch(() => {
          // keep local state if offline
        });
    }

    return () => {
      active = false;
    };
  }, []);

  const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || isSubmitting) return;
    setAuthError(null);
    setIsSubmitting(true);

    try {
      const email = emailInput.trim();
      const displayName = isSignUp && nameInput.trim() ? nameInput.trim() : email.split('@')[0];

      if (isSupabaseConfigured) {
        const supabase = createClient();
        if (isSignUp) {
          const { data, error } = await supabase.auth.signUp({
            email,
            password: passwordInput,
            options: {
              data: { full_name: displayName, preferred_size: preferredSize, city },
            },
          });
          if (error) throw error;
          const nextProfile: MemberProfile = {
            name: displayName,
            email,
            preferredSize,
            city,
            authProvider: 'supabase',
          };
          setProfile(nextProfile);
          window.localStorage.setItem('tomis-member', JSON.stringify(nextProfile));
          setPasswordInput('');
          fetch('/api/email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'account_welcome', to: email, customerName: displayName }),
          }).catch(() => {});
          toast(
            data.session
              ? `Welcome to Tomis, ${displayName}! Check your inbox for your welcome note.`
              : 'Account created! Check your email to confirm your address.',
            'success'
          );
          return;
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password: passwordInput,
          });
          if (error) throw error;
          const meta = (data.user?.user_metadata || {}) as Record<string, string>;
          const nextProfile: MemberProfile = {
            name: meta.full_name || displayName,
            email,
            preferredSize: meta.preferred_size || preferredSize,
            city: meta.city || city,
            authProvider: 'supabase',
          };
          setProfile(nextProfile);
          setPreferredSize(nextProfile.preferredSize);
          setCity(nextProfile.city);
          window.localStorage.setItem('tomis-member', JSON.stringify(nextProfile));
          setPasswordInput('');
          toast(`Signed in as ${nextProfile.name}`, 'success');
          return;
        }
      }

      // Local fallback when Supabase keys are not present in environment
      const nextProfile: MemberProfile = {
        name: displayName,
        email,
        preferredSize,
        city,
        authProvider: 'local',
      };
      setProfile(nextProfile);
      window.localStorage.setItem('tomis-member', JSON.stringify(nextProfile));
      setPasswordInput('');
      if (isSignUp) {
        fetch('/api/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'account_welcome', to: email, customerName: displayName }),
        }).catch(() => {});
      }
      toast(isSignUp ? `Welcome to Tomis, ${displayName}!` : `Signed in as ${displayName}`, 'success');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const updated = { ...profile, preferredSize, city };
    setProfile(updated);
    window.localStorage.setItem('tomis-member', JSON.stringify(updated));

    if (isSupabaseConfigured && profile.authProvider === 'supabase') {
      try {
        const supabase = createClient();
        await supabase.auth.updateUser({
          data: { full_name: profile.name, preferred_size: preferredSize, city },
        });
      } catch {
        // local copy already saved
      }
    }

    toast('Fit and delivery preferences saved', 'success');
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured) {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch {
        // continue signing out locally
      }
    }
    setProfile(null);
    window.localStorage.removeItem('tomis-member');
    toast('Signed out of your Tomis account', 'info');
  };

  return (
    <section style={{ padding: 'clamp(2.25rem, 5vw, 4rem) 0 5rem' }}>
      <div className="container" style={{ maxWidth: '1040px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <div>
            <span className="section-eyebrow">Tomis Member Hub</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)' }}>
              {profile ? `Welcome, ${profile.name}` : 'Your Account'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
              Manage saved shirts, track recent orders, and store your preferred Tomis fit.
            </p>
          </div>
          {profile && (
            <button type="button" onClick={handleSignOut} className="btn-secondary">
              SIGN OUT
            </button>
          )}
        </div>

        <div role="tablist" aria-label="Account sections" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.25rem' }}>
          {[
            { id: 'wishlist' as AccountTab, label: `Wishlist (${wishlistedProducts.length})` },
            { id: 'orders' as AccountTab, label: `Orders (${savedOrders.length})` },
            { id: 'profile' as AccountTab, label: profile ? 'Profile & Fit' : 'Sign In / Join' },
          ].map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.6rem 1.25rem',
                  border: active ? '1px solid var(--text-primary)' : '1px solid var(--border-strong)',
                  backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                  color: active ? 'var(--bg)' : 'var(--text-primary)',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'wishlist' && (
          <div>
            {wishlistedProducts.length === 0 ? (
              <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>No saved shirts yet</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Tap the heart icon on any Tomis colourway to build your shortlist.
                </p>
                <Link href="/shop" className="btn-accent">BROWSE THE COLLECTION →</Link>
              </div>
            ) : (
              <div className="product-grid">
                {wishlistedProducts.map(product => {
                  const v = product.variants[0];
                  return (
                    <div key={product.id} style={{ border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)', display: 'flex', flexDirection: 'column' }}>
                      <Link href={`/products/${product.slug}`} style={{ position: 'relative', aspectRatio: '3 / 4', backgroundColor: 'var(--bg-elevated)', display: 'block', overflow: 'hidden' }}>
                        <Image src={v.images[0].src} alt={v.images[0].alt} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
                      </Link>
                      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{product.name} · {v.color}</p>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{formatPrice(v.price)}</p>
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
                          <button
                            type="button"
                            onClick={() => {
                              addItem({
                                variantId: v.id,
                                productId: product.id,
                                slug: product.slug,
                                name: product.name,
                                color: v.color,
                                colorCode: v.colorCode,
                                size: preferredSize || 'M',
                                price: v.price,
                                quantity: 1,
                                image: v.images[0].src,
                              });
                              toast(`Added ${v.color} (Size ${preferredSize || 'M'}) to bag`, 'success');
                            }}
                            className="btn-accent"
                            style={{ flex: 1, minHeight: '2.5rem', padding: '0 0.75rem', fontSize: '0.68rem' }}
                          >
                            ADD SIZE {preferredSize || 'M'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              toggleWishlist(product.id);
                              toast(`Removed ${v.color} from Wishlist`, 'info');
                            }}
                            aria-label={`Remove ${v.color} from wishlist`}
                            style={{ padding: '0 0.75rem', border: '1px solid var(--border-strong)', background: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.8rem' }}
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            {savedOrders.length === 0 ? (
              <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>No orders placed yet</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Orders completed during checkout appear here automatically with live reference tracking.
                </p>
                <Link href="/shop" className="btn-accent">START SHOPPING →</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {savedOrders.map(order => (
                  <div key={order.orderNumber} style={{ padding: '1.5rem', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)', marginBottom: '1rem' }}>
                      <div>
                        <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                          Order Reference
                        </span>
                        <p style={{ fontWeight: 700, fontSize: '1rem' }}>{order.orderNumber}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ padding: '0.28rem 0.7rem', backgroundColor: 'var(--color-success)', color: '#FFFFFF', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                          {order.status}
                        </span>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                          {order.deliveryMethod} · {order.estimatedDays}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1rem' }}>
                      {order.items.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                          <span>{item.color} {item.name} (Size {item.size}) × {item.quantity}</span>
                          <span style={{ fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.85rem', borderTop: '1px solid var(--border)', fontWeight: 700 }}>
                      <span>Delivering to {order.shippingCity}, {order.shippingState}</span>
                      <span>Total: {formatPrice(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div style={{ maxWidth: '480px', padding: 'clamp(1.5rem, 4vw, 2.25rem)', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}>
            {profile ? (
              <form onSubmit={handleSavePreferences} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div>
                  <span className="section-eyebrow">Member Profile</span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>{profile.name}</h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{profile.email}</p>
                </div>

                <div>
                  <label htmlFor="pref-size" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    Preferred Shirt Size
                  </label>
                  <select id="pref-size" value={preferredSize} onChange={e => setPreferredSize(e.target.value)} style={inputStyle}>
                    {['S', 'M', 'L', 'XL', 'XXL'].map(sz => <option key={sz} value={sz}>Size {sz}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="pref-city" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    Default Delivery City
                  </label>
                  <input id="pref-city" type="text" value={city} onChange={e => setCity(e.target.value)} style={inputStyle} />
                </div>

                <button type="submit" className="btn-accent" style={{ width: '100%' }}>
                  SAVE PREFERENCES
                </button>
              </form>
            ) : (
              <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                  <span className="font-display" style={{ fontSize: '1.75rem', fontStyle: 'italic' }}>Tomis</span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginTop: '0.5rem' }}>
                    {isSignUp ? 'Create Your Account' : 'Welcome Back'}
                  </h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Save your favourite size, delivery city, and wishlist.
                  </p>
                </div>

                {isSignUp && (
                  <div>
                    <label htmlFor="member-name" style={{ display: 'block', fontSize: '0.66rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                      Full Name
                    </label>
                    <input id="member-name" type="text" required value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Tomiwa Adeyemi" style={inputStyle} />
                  </div>
                )}

                <div>
                  <label htmlFor="member-email" style={{ display: 'block', fontSize: '0.66rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    Email Address
                  </label>
                  <input id="member-email" type="email" required autoComplete="email" value={emailInput} onChange={e => setEmailInput(e.target.value)} placeholder="you@example.com" style={inputStyle} />
                </div>

                <div>
                  <label htmlFor="member-password" style={{ display: 'block', fontSize: '0.66rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    Password
                  </label>
                  <input id="member-password" type="password" required minLength={6} autoComplete={isSignUp ? 'new-password' : 'current-password'} value={passwordInput} onChange={e => setPasswordInput(e.target.value)} placeholder="••••••••" style={inputStyle} />
                </div>

                {authError && (
                  <p role="alert" style={{ color: 'var(--color-error)', fontSize: '0.82rem', fontWeight: 500 }}>
                    {authError}
                  </p>
                )}

                <button type="submit" disabled={isSubmitting} className="btn-accent" style={{ width: '100%' }}>
                  {isSubmitting ? 'PLEASE WAIT…' : isSignUp ? 'CREATE ACCOUNT →' : 'SIGN IN →'}
                </button>

                <p style={{ textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-secondary)', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                  {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(prev => !prev); setAuthError(null); }}
                    style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 600, textDecoration: 'underline', cursor: 'pointer' }}
                  >
                    {isSignUp ? 'Sign in' : 'Join Tomis'}
                  </button>
                </p>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
