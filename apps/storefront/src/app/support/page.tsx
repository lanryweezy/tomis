'use client';

import { useState } from 'react';
import Link from 'next/link';

const faqs = [
  {
    q: 'What is the signature half-collar?',
    a: 'Our mandarin half-collar silhouette removes traditional collar bulk for a sharp, breathable neckline that works equally well under a blazer, on its own at dinner, or in Lagos heat.',
  },
  {
    q: 'What sizes do you offer and how do they fit?',
    a: 'We carry S, M, L, XL, and XXL. Every TOMIS shirt is tailored with a modern relaxed drape that fits true to size. Check our interactive Size Guide for chest, shoulder, and length measurements in cm or inches.',
  },
  {
    q: 'What fabric is used?',
    a: '100% long-staple cotton woven at 140 GSM. It is lightweight, breathable in humid climates, opaque enough for crisp structure, and softens with every wash.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'You can pay online securely via Flutterwave (Visa, Mastercard, Verve, Bank Transfer, and USSD), Paystack where enabled, or choose Pay on Delivery within eligible Lagos and Nigerian zones.',
  },
  {
    q: 'How long does delivery take and when is shipping free?',
    a: 'Lagos Standard takes 1-2 working days (₦1,500) and Nationwide Standard takes 2-5 working days (₦2,500). Both standard options are FREE on orders of ₦50,000 or more. Express options are also available at checkout.',
  },
  {
    q: 'Can I return or exchange my shirt?',
    a: 'Yes. Unworn shirts with original tags attached can be returned or exchanged for a different size within 14 days of delivery. Reach out on WhatsApp or email with your order number.',
  },
  {
    q: 'Where are TOMIS shirts crafted?',
    a: 'Every TOMIS half-collar shirt is cut and finished in Lagos, Nigeria by skilled local tailors.',
  },
  {
    q: 'Do you ship outside Nigeria?',
    a: 'We currently ship across all 36 Nigerian states and the FCT. International shipping to the UK, US, and Europe is coming next. Subscribe to the newsletter for launch access.',
  },
];

const careSteps = [
  { label: 'Wash', detail: 'Machine wash cold (30°C) on a gentle cycle with like colours.' },
  { label: 'Dry', detail: 'Hang dry in shade or tumble dry low to preserve the 140 GSM cotton weave.' },
  { label: 'Press', detail: 'Steam or iron on medium heat while slightly damp for a crisp collar.' },
  { label: 'Avoid', detail: 'Do not bleach or dry clean with harsh solvents.' },
];

export default function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section style={{ padding: 'clamp(4rem, 8vw, 6.5rem) 0', backgroundColor: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 1.5rem' }}>
        <span className="section-eyebrow">Client Care</span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.25rem, 6vw, 3.5rem)',
            lineHeight: 1.05,
            marginTop: '0.5rem',
            marginBottom: '1rem',
          }}
        >
          How can we help?
        </h1>
        <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '580px', marginBottom: '2.75rem' }}>
          Questions on sizing, colour matching, payments, or an active order? Our Lagos client care team responds quickly on WhatsApp and email.
        </p>

        {/* Contact Cards */}
        <section id="contact" style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <a
              href="https://wa.me/2349033967809?text=Hello%20TOMIS%20Team%2C%20I%20need%20help%20with%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '1.35rem',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-card)',
                textDecoration: 'none',
                color: 'var(--text-primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                WhatsApp Concierge
              </span>
              <span style={{ fontSize: '1rem', fontWeight: 600 }}>+234 903 396 7809</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Fastest reply for sizing & orders</span>
            </a>

            <a
              href="mailto:hello@tomis.ng"
              style={{
                padding: '1.35rem',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-card)',
                textDecoration: 'none',
                color: 'var(--text-primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Email Support
              </span>
              <span style={{ fontSize: '1rem', fontWeight: 600 }}>hello@tomis.ng</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Returns, press & bulk orders</span>
            </a>

            <div
              style={{
                padding: '1.35rem',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Atelier Hours
              </span>
              <span style={{ fontSize: '1rem', fontWeight: 600 }}>Mon-Fri, 9am-5pm WAT</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Lagos, Nigeria</span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginBottom: '1.25rem' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.q} style={{ borderBottom: '1px solid var(--border)' }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.15rem 0',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      textAlign: 'left',
                      color: 'var(--text-primary)',
                      fontSize: '0.98rem',
                      fontWeight: 500,
                    }}
                  >
                    <span>{faq.q}</span>
                    <span aria-hidden="true" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p style={{ paddingBottom: '1.2rem', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Garment Care Guide */}
        <section id="care" style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginBottom: '1.25rem' }}>
            140 GSM Cotton Care Guide
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {careSteps.map(step => (
              <div
                key={step.label}
                style={{
                  padding: '1.25rem',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <p style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  {step.label}
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Links */}
        <section style={{ paddingTop: '1.75rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
          {[
            { label: 'Size Guide', href: '/size-guide' },
            { label: 'Shipping & Delivery', href: '/shipping' },
            { label: 'Returns & Exchanges', href: '/returns' },
            { label: 'Legal Policies', href: '/legal' },
          ].map(link => (
            <Link
              key={link.label}
              href={link.href}
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
              }}
            >
              {link.label}
            </Link>
          ))}
        </section>
      </div>
    </section>
  );
}
