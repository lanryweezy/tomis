'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '@/data/products';

const collections = [
  {
    name: 'Signature Complete',
    eyebrow: `${products.length} COLOURWAYS`,
    description: 'Every shade of our Lagos-crafted 140 GSM mandarin half-collar shirt in one view.',
    image: '/images/lifestyle/white-architecture.jpg',
    href: '/shop',
  },
  {
    name: 'Essentials',
    eyebrow: '4 COLOURWAYS · BLACK, NAVY, CREAM, STONE',
    description: 'Foundational architectural tones that anchor every workday and evening rotation.',
    image: '/images/lifestyle/navy-model.jpg',
    href: '/shop?collection=essentials',
  },
  {
    name: 'Earth Tones',
    eyebrow: '5 COLOURWAYS · OLIVE, BROWN, TERRACOTTA, SAGE, SAND',
    description: 'Grounded, sun-warmed pigments inspired by West African architecture and landscape.',
    image: '/images/lifestyle/terracotta-model.jpg',
    href: '/shop?collection=earth-tones',
  },
  {
    name: 'Bold',
    eyebrow: '4 COLOURWAYS · DUSTY PINK, LAVENDER, BURGUNDY, SKY',
    description: 'Expressive statement colours cut with quiet poise for dinners, galleries, and weekends.',
    image: '/images/lifestyle/burgundy-model.jpg',
    href: '/shop?collection=bold',
  },
];

export default function CollectionsPage() {
  return (
    <>
      <section style={{ backgroundColor: 'var(--obsidian)', color: 'var(--obsidian-text)', padding: 'clamp(3rem, 7vw, 4.75rem) 0' }}>
        <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#8FB2FF' }}>
            CURATED BY MOOD
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 6vw, 4.5rem)', lineHeight: 0.94, color: '#FFFFFF' }}>
            COLLECTIONS
          </h1>
          <p style={{ color: 'var(--obsidian-muted)', maxWidth: '500px', fontSize: '0.95rem' }}>
            One iconic silhouette organized into four effortless colour moods.
          </p>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <div className="collections-grid">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  href={collection.href}
                  style={{
                    display: 'block',
                    textDecoration: 'none',
                    color: 'inherit',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-card)',
                    overflow: 'hidden',
                  }}
                >
                  <div className="img-hover" style={{ aspectRatio: '16 / 10', backgroundColor: 'var(--bg-elevated)' }}>
                    <Image
                      src={collection.image}
                      alt={`${collection.name} collection`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover', objectPosition: 'center 22%' }}
                    />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <span className="section-eyebrow" style={{ marginBottom: '0.35rem' }}>{collection.eyebrow}</span>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
                      {collection.name}
                    </h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {collection.description}
                    </p>
                    <span style={{ display: 'inline-block', marginTop: '1rem', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                      Explore Collection →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
