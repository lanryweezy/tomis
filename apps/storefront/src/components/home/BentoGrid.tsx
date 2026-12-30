'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { timeOfDay } from '@/data/constants';

export default function BentoGrid() {
  return (
    <section className="section-spacing" style={{ backgroundColor: 'var(--bg-elevated)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        {/* Signature Craftsmanship Bento */}
        <div className="bento-grid">
          <div
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              padding: 'clamp(2rem, 5vw, 4rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '1.25rem',
            }}
          >
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>Tailoring & Architecture</span>
            <h2 className="section-title">THE HALF-COLLAR</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '460px', fontSize: '0.96rem' }}>
              Cut at an exact 2.8 cm band height with single-needle seams and genuine mother-of-pearl buttons. Our 140 GSM combed cotton breathes naturally in Lagos heat while holding a sharp drape all day.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem', padding: '1.1rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
              {[
                { stat: '140\u00A0GSM', label: 'Combed Cotton' },
                { stat: '2.8 cm', label: 'Signature Band' },
                { stat: '13', label: 'Curated Colours' },
              ].map(item => (
                <div key={item.label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--text-primary)', lineHeight: 1.1 }}>{item.stat}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{item.label}</p>
                </div>
              ))}
            </div>
            <div>
              <Link href="/shop" className="btn-primary">
                SHOP HALF-COLLAR →
              </Link>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="img-hover" style={{ minHeight: '280px', backgroundColor: 'var(--bg-card)' }}>
              <Image src="/images/editorial/craft-tools.jpg" alt="Tailoring shears and brass tape on Tomis fabric" fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className="img-hover" style={{ minHeight: '280px', backgroundColor: 'var(--bg-card)' }}>
              <Image src="/images/products/navy-front.jpg" alt="Tomis Navy Half-Collar Shirt flat lay" fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>

        {/* Time-of-Day Interactive Lookbook */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-eyebrow">24 Hours in Tomis</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)' }}>FROM FIRST MEETING TO LAST LIGHT.</h2>
            </div>
            <Link href="/journal" className="btn-text">READ THE STYLE JOURNAL →</Link>
          </div>

          <div className="time-grid">
            {timeOfDay.map((slot, idx) => (
              <motion.div
                key={slot.time}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
              >
                <Link
                  href={`/products/${slot.slug}`}
                  style={{ display: 'block', textDecoration: 'none', color: 'inherit', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                  <div className="img-hover" style={{ aspectRatio: '4 / 5', backgroundColor: 'var(--bg)' }}>
                    <Image src={slot.image} alt={`${slot.label}: ${slot.description}`} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover', objectPosition: 'center 20%' }} />
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.75rem',
                        left: '0.75rem',
                        padding: '0.28rem 0.6rem',
                        backgroundColor: 'rgba(16,17,20,0.78)',
                        color: '#FFFFFF',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        letterSpacing: '0.14em',
                      }}
                    >
                      {slot.time}
                    </span>
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--text-primary)' }}>{slot.label}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{slot.description}</p>
                    <span style={{ display: 'inline-block', marginTop: '0.6rem', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase' }}>
                      Shop this shirt →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
