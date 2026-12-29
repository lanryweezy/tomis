'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const pillars = [
  { title: 'Lagos Express Delivery', desc: '1–2 working days across Lagos; free on orders over ₦50,000.' },
  { title: '14-Day Free Exchanges', desc: 'Need a different size or colour? Swaps are fast and complimentary.' },
  { title: '140 GSM Combed Cotton', desc: 'Breathable, pre-washed fabric engineered for warm-weather poise.' },
  { title: 'Protected Checkout', desc: 'Encrypted card, bank transfer, and Paystack checkout protection.' },
];

export default function CTA() {
  return (
    <section className="section-spacing">
      <div className="container">
        <div
          className="trust-strip-grid"
          style={{
            paddingBottom: 'clamp(3rem, 6vw, 4.5rem)',
            marginBottom: 'clamp(3rem, 6vw, 4.5rem)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          {pillars.map((pillar, i) => (
            <div key={pillar.title} style={{ padding: '1.25rem', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
              <span style={{ fontSize: '0.66rem', fontWeight: 600, letterSpacing: '0.2em', color: 'var(--accent)' }}>
                0{i + 1}
              </span>
              <h3 style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.45rem' }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.6 }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem' }}
        >
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>Ready for Effortless Dressing</span>
          <h2 className="section-title">EXPERIENCE TOMIS</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
            Start with one iconic colourway — or pair two shirts to unlock complimentary Lagos delivery and use <strong>TOMIS10</strong> for 10% off.
          </p>
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.5rem' }}>
            <Link href="/shop" className="btn-accent">
              SHOP ALL 13 COLOURS →
            </Link>
            <Link href="/size-guide" className="btn-secondary">
              VIEW SIZE GUIDE
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
