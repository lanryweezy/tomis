'use client';

import Link from 'next/link';
import { useState } from 'react';

const shopLinks = [
  { label: 'All Half-Collar Shirts', href: '/shop' },
  { label: 'Curated Edit', href: '/new-in' },
  { label: 'Collections', href: '/collections' },
  { label: 'Essentials', href: '/shop?collection=essentials' },
  { label: 'Earth Tones', href: '/shop?collection=earth-tones' },
];

const companyLinks = [
  { label: 'Our Story', href: '/about' },
  { label: 'Journal', href: '/journal' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Careers', href: '/careers' },
];

const supportLinks = [
  { label: 'Contact Us', href: '/support#contact' },
  { label: 'FAQ', href: '/support#faq' },
  { label: 'Shipping & Delivery', href: '/shipping' },
  { label: 'Returns & Exchanges', href: '/returns' },
  { label: 'Size Guide', href: '/size-guide' },
  { label: 'Account & Orders', href: '/account' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
];

export default function TomisFooter() {
  const [newsletterStatus, setNewsletterStatus] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleNewsletterSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setIsSuccess(false);
    setNewsletterStatus('Joining…');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.get('email') }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Unable to subscribe');
      setIsSuccess(true);
      setNewsletterStatus(payload.message || 'Welcome to Tomis. Check your inbox for your welcome note and code TOMIS10.');
      form.reset();
    } catch (error) {
      setIsSuccess(false);
      setNewsletterStatus(error instanceof Error ? error.message : 'Unable to subscribe');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <footer
      style={{
        backgroundColor: 'var(--obsidian)',
        color: 'var(--obsidian-text)',
        padding: '4.5rem 0 4.5rem',
        borderTop: '1px solid var(--obsidian-border)',
      }}
    >
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <Link
              href="/"
              className="font-display"
              style={{ fontSize: '1.85rem', fontStyle: 'italic', color: '#FFFFFF', textDecoration: 'none', lineHeight: 1 }}
            >
              Tomis
            </Link>
            <p style={{ fontSize: '0.88rem', color: 'var(--obsidian-muted)', lineHeight: 1.7, maxWidth: '18rem' }}>
              The signature half-collar shirt. Cut from 140 GSM combed cotton in Lagos for the life you actually live.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.25rem' }}>
              <a href="mailto:hello@tomis.ng" style={{ fontSize: '0.84rem', color: 'var(--obsidian-muted)', textDecoration: 'none' }}>
                hello@tomis.ng
              </a>
              <a href="https://wa.me/2349033967809" rel="noreferrer" target="_blank" style={{ fontSize: '0.84rem', color: 'var(--obsidian-muted)', textDecoration: 'none' }}>
                WhatsApp Concierge ↗
              </a>
              <a href="https://www.instagram.com/tomis_inc/" rel="noreferrer" target="_blank" style={{ fontSize: '0.84rem', color: 'var(--obsidian-muted)', textDecoration: 'none' }}>
                Instagram @tomis_inc ↗
              </a>
            </div>
          </div>

          {[
            { title: 'Shop', items: shopLinks },
            { title: 'Company', items: companyLinks },
            { title: 'Support', items: supportLinks },
          ].map(col => (
            <div key={col.title} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <h3 style={{ letterSpacing: '0.22em', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 600, color: '#FFFFFF' }}>
                {col.title}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {col.items.map(item => (
                  <li key={item.label}>
                    <Link href={item.href} style={{ fontSize: '0.86rem', color: 'var(--obsidian-muted)', textDecoration: 'none' }}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--obsidian-border)', margin: '2.75rem 0 2rem' }} />

        {/* Newsletter Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <p style={{ fontWeight: 600, fontSize: '1rem', color: '#FFFFFF', marginBottom: '0.25rem' }}>
              Join the Tomis Family and Get 10% Off
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--obsidian-muted)' }}>
              Early access to limited colour drops, styling notes, and Lagos studio stories.
            </p>
          </div>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form" style={{ display: 'flex', gap: '0.5rem', flex: '1 1 320px', maxWidth: '460px', flexWrap: 'wrap' }}>
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input
              id="footer-email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              required
              style={{
                flex: '1 1 210px',
                minHeight: '3rem',
                padding: '0 1rem',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#FFFFFF',
                fontSize: '0.86rem',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                minHeight: '3rem',
                padding: '0 1.65rem',
                backgroundColor: '#FFFFFF',
                color: '#101114',
                border: '1px solid #FFFFFF',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                cursor: isSubmitting ? 'wait' : 'pointer',
              }}
            >
              {isSubmitting ? 'JOINING…' : 'SUBSCRIBE'}
            </button>
            {newsletterStatus && (
              <p
                role="status"
                aria-live="polite"
                style={{
                  flexBasis: '100%',
                  fontSize: '0.8rem',
                  color: isSuccess ? '#4ADE80' : '#FCA5A5',
                  marginTop: '0.25rem',
                }}
              >
                {newsletterStatus}
              </p>
            )}
          </form>
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--obsidian-border)', margin: '2rem 0 1.35rem' }} />

        {/* Nigerian Delivery & Style SEO Hubs */}
        <nav aria-label="Nigeria delivery and style guides" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem 1.1rem', marginBottom: '1.35rem' }}>
          <span style={{ fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#FFFFFF', opacity: 0.7 }}>
            Nigeria Delivery:
          </span>
          {[
            { label: 'Lagos', href: '/nigeria/lagos' },
            { label: 'Lekki & VI', href: '/nigeria/lekki' },
            { label: 'Ikeja', href: '/nigeria/ikeja' },
            { label: 'Abuja', href: '/nigeria/abuja' },
            { label: 'Port Harcourt', href: '/nigeria/port-harcourt' },
            { label: 'Ibadan', href: '/nigeria/ibadan' },
            { label: 'Enugu', href: '/nigeria/enugu' },
            { label: 'Kano', href: '/nigeria/kano' },
            { label: 'Mandarin Collar Shirts', href: '/style/mandarin-collar-shirts-nigeria' },
            { label: 'Lagos Smart Casual', href: '/style/lagos-smart-casual-shirts' },
            { label: '140 GSM Cotton', href: '/style/breathable-cotton-shirts-nigeria' },
          ].map(item => (
            <Link
              key={item.href}
              href={item.href}
              style={{ fontSize: '0.75rem', color: 'var(--obsidian-muted)', textDecoration: 'none' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--obsidian-muted)' }}>
            &copy; {new Date().getFullYear()} Tomis Lagos. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--obsidian-muted)', letterSpacing: '0.08em' }}>
              FLUTTERWAVE · PAYSTACK · VISA · MASTERCARD · BANK TRANSFER
            </span>
            <div style={{ display: 'flex', gap: '1.1rem' }}>
              {legalLinks.map(item => (
                <Link key={item.label} href={item.href} style={{ fontSize: '0.76rem', color: 'var(--obsidian-muted)', textDecoration: 'none' }}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
