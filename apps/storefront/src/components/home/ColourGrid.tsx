'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { colourGrid } from '@/data/constants';

export default function ColourGrid() {
  return (
    <section className="section-spacing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
          <span className="section-eyebrow">Shop by Colour</span>
          <h2 className="section-title">CHOOSE YOUR MOOD.</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.65rem' }}>
            Select a palette to filter the collection immediately.
          </p>
        </div>

        <div className="colour-grid">
          {colourGrid.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <Link
                href={`/shop?color=${c.slug}`}
                aria-label={`Shop ${c.name.toLowerCase()} Tomis half-collar shirts`}
                className="img-hover"
                style={{
                  display: 'block',
                  aspectRatio: '3 / 4',
                  backgroundColor: c.bg,
                  position: 'relative',
                  textDecoration: 'none',
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={c.image}
                  alt={`${c.name} Tomis Half-Collar Shirt editorial`}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(180deg, rgba(0,0,0,0.06) 25%, color-mix(in srgb, ${c.bg} 86%, #000000) 100%)`,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '1rem',
                    right: '1rem',
                    bottom: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                  }}
                >
                  <span style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: c.bg, border: '1.5px solid rgba(255,255,255,0.85)', marginBottom: '0.35rem' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)', color: '#FFFFFF', lineHeight: 1.05 }}>
                    {c.name}
                  </h3>
                  <span style={{ color: 'rgba(255,255,255,0.82)', letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: '0.62rem', fontWeight: 500 }}>
                    {c.sub} →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
