'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { products, formatPrice } from '@/data/products';

const heroLooks = [
  {
    id: 'cream',
    label: 'Cream',
    subtitle: 'Architectural Lagos',
    colorCode: '#F3ECE1',
    image: '/images/lifestyle/white-architecture.jpg',
    slug: 'half-collar-shirt-cream',
  },
  {
    id: 'black',
    label: 'Black',
    subtitle: 'Studio Essential',
    colorCode: '#101114',
    image: '/images/lifestyle/black-office.jpg',
    slug: 'half-collar-shirt-black',
  },
  {
    id: 'navy',
    label: 'Navy',
    subtitle: 'The Classic',
    colorCode: '#0B1F5E',
    image: '/images/lifestyle/navy-model.jpg',
    slug: 'half-collar-shirt-navy',
  },
  {
    id: 'terracotta',
    label: 'Terracotta',
    subtitle: 'Golden Hour',
    colorCode: '#C67B5C',
    image: '/images/lifestyle/terracotta-model.jpg',
    slug: 'half-collar-shirt-terracotta',
  },
];

export default function Hero() {
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  const activeLook = heroLooks[activeLookIndex];

  return (
    <section style={{ padding: 'clamp(1.75rem, 4vw, 3.25rem) 0 clamp(2.5rem, 5vw, 4rem)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div className="hero-grid">
          {/* Left Editorial Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '580px' }}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                THE SIGNATURE COLLECTION · {products.length} COLOURS · {formatPrice(28000)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-display"
            >
              THE SHIRT<br />
              <span style={{ color: 'var(--accent)' }}>YOU LIVE IN.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55 }}
              style={{ fontSize: '1.02rem', lineHeight: 1.75, color: 'var(--text-secondary)', maxWidth: '470px' }}
            >
              Our signature mandarin half-collar shirt, tailored in Lagos from breathable 140 GSM combed cotton. Effortless from morning boardrooms to late-night dinners.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.55 }}
              style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}
            >
              <Link href="/shop" className="btn-accent">
                SHOP THE COLLECTION →
              </Link>
              <Link href="#signature-edit" className="btn-secondary">
                EXPLORE COLOURS
              </Link>
            </motion.div>

            {/* Interactive Colour Quick-Jump Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                  Preview Campaign Look
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Lagos 1–2 days · Free delivery over ₦50,000
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {heroLooks.map((look, index) => {
                  const active = index === activeLookIndex;
                  return (
                    <button
                      key={look.id}
                      type="button"
                      onClick={() => setActiveLookIndex(index)}
                      aria-pressed={active}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.4rem 0.75rem',
                        border: active ? '1px solid var(--text-primary)' : '1px solid var(--border-strong)',
                        backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                        color: 'var(--text-primary)',
                        fontSize: '0.75rem',
                        fontWeight: active ? 600 : 400,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: look.colorCode,
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                      {look.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Editorial Frame */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                aspectRatio: '4 / 5',
                maxHeight: '76vh',
                width: '100%',
                backgroundColor: 'var(--bg-elevated)',
                overflow: 'hidden',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLook.id}
                  initial={{ opacity: 0.25, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <Image
                    src={activeLook.image}
                    alt={`Model wearing Tomis Half-Collar Shirt in ${activeLook.label}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Shop-This-Look Card */}
              <Link
                href={`/products/${activeLook.slug}`}
                style={{
                  position: 'absolute',
                  left: '1rem',
                  right: '1rem',
                  bottom: '1rem',
                  padding: '0.95rem 1.15rem',
                  backgroundColor: 'color-mix(in srgb, var(--bg-card) 92%, transparent)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--border)',
                  textDecoration: 'none',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: activeLook.colorCode,
                      border: '1px solid var(--border-strong)',
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <p style={{ fontSize: '0.84rem', fontWeight: 600, lineHeight: 1.2 }}>
                      Half-Collar Shirt — {activeLook.label}
                    </p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      {activeLook.subtitle} · {formatPrice(28000)}
                    </p>
                  </div>
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                  SHOP LOOK →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
