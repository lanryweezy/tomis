'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function EditorialHero() {
  return (
    <section className="editorial-split" style={{ overflow: 'hidden' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        style={{
          backgroundColor: 'var(--navy)',
          color: 'var(--navy-text)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 'clamp(3rem, 7vw, 5.5rem) clamp(1.5rem, 5vw, 3.5rem)',
          gap: '1.35rem',
        }}
      >
        <span style={{ fontSize: '0.66rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.68)', fontWeight: 600 }}>
          THE TOMIS UNIFORM
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', lineHeight: 0.94, color: '#FFFFFF' }}>
          ONE SHIRT.<br />MANY LIVES.
        </h2>
        <p style={{ maxWidth: '390px', fontSize: '0.94rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
          Clean architectural collar lines engineered to hold their poise from 8am pitches to midnight terraces — without a tie in sight.
        </p>
        <Link
          href="/about"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.85rem 1.85rem',
            border: '1px solid rgba(255,255,255,0.45)',
            color: '#FFFFFF',
            textDecoration: 'none',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginTop: '0.5rem',
          }}
        >
          DISCOVER OUR CRAFT →
        </Link>
      </motion.div>

      <div style={{ position: 'relative', minHeight: '420px', overflow: 'hidden', backgroundColor: 'var(--bg-elevated)' }}>
        <Image
          src="/images/lifestyle/olive-glasses.jpg"
          alt="Man wearing Tomis olive half-collar shirt in minimalist Lagos studio"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
        />
      </div>
    </section>
  );
}
