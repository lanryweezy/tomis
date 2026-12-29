'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      className="hero-fullbleed"
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: '#0A0E18',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Full-Bleed Hero Campaign Image */}
      <motion.div
        initial={{ opacity: 0.35, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Image
          src="/images/lifestyle/hero-olive-ikoyi.jpg"
          alt="Model wearing Tomis Half-Collar Shirt in Olive at an Ikoyi Lagos architectural villa"
          fill
          priority
          sizes="100vw"
          className="hero-bg-image"
          style={{ objectFit: 'cover' }}
        />
      </motion.div>

      {/* Directional Editorial Scrim for Crisp Typography Legibility */}
      <div className="hero-scrim" aria-hidden="true" />

      {/* Editorial Copy & CTAs */}
      <div className="container hero-content-wrap">
        <div className="hero-copy">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-display"
            style={{ color: '#FFFFFF' }}
          >
            THE SHIRT<br />
            <span style={{ color: '#E8DFD1' }}>YOU LIVE IN.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            style={{
              fontSize: '1.04rem',
              lineHeight: 1.75,
              color: 'rgba(255, 255, 255, 0.88)',
              maxWidth: '470px',
              textShadow: '0 1px 12px rgba(0, 0, 0, 0.25)',
            }}
          >
            Our signature mandarin half-collar shirt, tailored in Lagos from breathable 140 GSM combed cotton. Effortless from morning boardrooms to late-night dinners.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.25rem' }}
          >
            <Link href="/shop" className="hero-btn-primary">
              SHOP THE COLLECTION →
            </Link>
            <Link href="#signature-edit" className="hero-btn-secondary">
              EXPLORE COLOURS
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
