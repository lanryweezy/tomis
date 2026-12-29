'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { values, milestones } from '@/data/constants';

export default function AboutPage() {
  return (
    <>
      {/* Full-contrast Editorial Hero (fixed invisible white-on-white split!) */}
      <section style={{ position: 'relative', minHeight: '64vh', display: 'flex', alignItems: 'center', overflow: 'hidden', backgroundColor: 'var(--navy)' }}>
        <Image
          src="/images/lifestyle/white-architecture.jpg"
          alt="Tomis Lagos architectural menswear campaign"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 25%', opacity: 0.42 }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11,31,94,0.68) 0%, rgba(16,17,20,0.82) 100%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '5rem 1.5rem' }}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#9CC0FF', display: 'block', marginBottom: '0.85rem' }}
          >
            OUR STORY
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.2rem, 8vw, 6.2rem)', lineHeight: 0.92, color: '#FFFFFF' }}
          >
            TOMIS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="font-serif"
            style={{ fontSize: 'clamp(1.15rem, 2.5vw, 1.5rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.86)', marginTop: '0.9rem' }}
          >
            Modern African smart casual, crafted in Lagos for the world.
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-spacing">
        <div className="container" style={{ maxWidth: '760px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>Our Philosophy</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', lineHeight: 1.08 }}>
            THE WORLD IS FULL OF CHOICES.<br />YOUR CLOSET DOESN&apos;T HAVE TO BE.
          </h2>
          <div style={{ width: '3.5rem', height: '1px', backgroundColor: 'var(--border-strong)', margin: '0.5rem 0' }} />
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1rem' }}>
            Tomis began with a quiet observation: modern men don&apos;t need louder wardrobes — they need sharper foundations. Our signature 140 GSM combed-cotton half-collar shirt removes morning decision fatigue while elevating every room you walk into.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-spacing" style={{ backgroundColor: 'var(--bg-elevated)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-eyebrow">What We Stand For</span>
            <h2 className="section-title">OUR VALUES</h2>
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                style={{ padding: '1.5rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <div style={{ width: '2.85rem', height: '2.85rem', backgroundColor: 'var(--navy)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--text-primary)' }}>{value.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones — Obsidian dark-safe */}
      <section className="section-spacing" style={{ backgroundColor: 'var(--obsidian)', color: 'var(--obsidian-text)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#8FB2FF', display: 'block', marginBottom: '0.5rem' }}>
              THE JOURNEY
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.1rem, 4.5vw, 3.25rem)', color: '#FFFFFF', lineHeight: 0.96 }}>
              FROM LAGOS TO THE WORLD
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {milestones.map((milestone, index) => (
              <div key={index} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', paddingBottom: '1.5rem', borderBottom: '1px solid var(--obsidian-border)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#8FB2FF', flexShrink: 0, width: '4rem' }}>
                  {milestone.year}
                </span>
                <p style={{ color: 'var(--obsidian-text)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                  {milestone.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-spacing" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '540px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <h2 className="section-title">EXPERIENCE TOMIS</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Discover the signature half-collar shirt in 13 curated colourways.
          </p>
          <Link href="/shop" className="btn-accent" style={{ marginTop: '0.5rem' }}>
            SHOP THE COLLECTION →
          </Link>
        </div>
      </section>
    </>
  );
}
