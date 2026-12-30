'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/Toast';

export default function NewsletterPopup() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [subscribedCode, setSubscribedCode] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (pathname === '/checkout' || pathname === '/cart' || pathname === '/account') return;
    const timer = setTimeout(() => {
      try {
        const dismissed = localStorage.getItem('tomis-newsletter-dismissed');
        if (!dismissed) setShow(true);
      } catch {
        // ignore storage errors
      }
    }, 24000);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!show) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShow(false);
        localStorage.setItem('tomis-newsletter-dismissed', 'true');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [show]);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem('tomis-newsletter-dismissed', 'true');
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;
    setIsSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok && response.status !== 409) {
        throw new Error(data.error || 'Subscription could not be completed.');
      }
      setSubscribedCode('TOMIS10');
      localStorage.setItem('tomis-newsletter-dismissed', 'true');
      toast('10% welcome code unlocked: TOMIS10', 'success');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Subscription could not be completed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText('TOMIS10');
      toast('Code TOMIS10 copied to clipboard', 'success');
    } catch {
      toast('Use code TOMIS10 at checkout', 'info');
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
        >
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(10, 12, 16, 0.56)', backdropFilter: 'blur(4px)' }} onClick={dismiss} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-title"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            style={{
              position: 'relative',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-strong)',
              maxWidth: '460px',
              width: '100%',
              padding: 'clamp(1.75rem, 5vw, 2.5rem)',
              textAlign: 'center',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.28)',
            }}
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close welcome offer"
              style={{ position: 'absolute', top: '0.85rem', right: '0.85rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.25rem', padding: '0.25rem' }}
            >
              ✕
            </button>

            <span className="section-eyebrow">Join the Tomis Family</span>
            <h2 id="newsletter-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--text-primary)', marginBottom: '0.65rem' }}>
              {subscribedCode ? 'Your 10% Code is Ready' : 'Get 10% Off Your First Shirt'}
            </h2>

            {subscribedCode ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Apply this code at checkout for 10% off your order:
                </p>
                <button
                  type="button"
                  onClick={copyCode}
                  style={{
                    padding: '0.9rem 1.25rem',
                    border: '1px dashed var(--accent)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    letterSpacing: '0.22em',
                    cursor: 'pointer',
                  }}
                >
                  {subscribedCode} · COPY
                </button>
                <button type="button" onClick={dismiss} className="btn-accent" style={{ width: '100%' }}>
                  START SHOPPING →
                </button>
              </div>
            ) : (
              <>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  Subscribe for early access to limited Lagos colour drops and receive 10% off your first order.
                </p>
                <form onSubmit={handleSubmit} className="newsletter-form" style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    required
                    aria-label="Email address"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    style={{
                      flex: 1,
                      padding: '0.8rem 1rem',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.88rem',
                      outline: 'none',
                    }}
                  />
                  <button type="submit" disabled={isSubmitting} className="btn-accent" style={{ minHeight: '46px', padding: '0.75rem 1.4rem' }}>
                    {isSubmitting ? 'SENDING…' : 'UNLOCK 10%'}
                  </button>
                </form>
                {status && <p role="alert" style={{ marginTop: '0.75rem', color: 'var(--color-error)', fontSize: '0.82rem' }}>{status}</p>}
                <button
                  type="button"
                  onClick={dismiss}
                  style={{ marginTop: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.78rem', textDecoration: 'underline' }}
                >
                  No thanks, I&apos;ll browse first
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
