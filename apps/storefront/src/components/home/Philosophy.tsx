'use client';
import { motion } from 'framer-motion';

export default function Philosophy() {
  return (
    <section
      className="section-spacing"
      style={{
        backgroundColor: 'var(--obsidian)',
        color: 'var(--obsidian-text)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{ maxWidth: '820px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.75rem, 4.2vw, 2.9rem)',
            lineHeight: 1.28,
            fontStyle: 'italic',
            color: '#FFFFFF',
          }}
        >
          &ldquo;The world is full of choices. Your closet doesn&apos;t have to be.&rdquo;
        </p>
        <div style={{ width: '3.25rem', height: '1px', backgroundColor: 'rgba(255,255,255,0.3)', margin: '2rem auto' }} />
        <p style={{ color: 'var(--obsidian-muted)', letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.66rem', fontWeight: 600 }}>
          THE TOMIS PHILOSOPHY · LAGOS
        </p>
      </motion.div>
    </section>
  );
}
