'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { StoreProductCard } from '@/components/StoreProductCard';

export default function NewInPage() {
  const curatedSlugs = [
    'half-collar-shirt-black',
    'half-collar-shirt-navy',
    'half-collar-shirt-terracotta',
    'half-collar-shirt-burgundy',
    'half-collar-shirt-sage',
    'half-collar-shirt-sky',
    'half-collar-shirt-lavender',
    'half-collar-shirt-cream',
  ];
  const editProducts = curatedSlugs
    .map(slug => products.find(p => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <>
      <section style={{ backgroundColor: 'var(--obsidian)', color: 'var(--obsidian-text)', padding: 'clamp(3rem, 7vw, 4.75rem) 0' }}>
        <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#8FB2FF' }}>
            CURATED SEASONAL EDIT
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 6vw, 4.5rem)', lineHeight: 0.94, color: '#FFFFFF' }}>
            NEW IN · THE EDIT
          </h1>
          <p style={{ color: 'var(--obsidian-muted)', maxWidth: '500px', fontSize: '0.95rem' }}>
            Our most-requested colourways of the season, photographed in Lagos and ready to ship nationwide.
          </p>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <div className="product-grid">
            {editProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
              >
                <StoreProductCard product={product} priority={index < 4} />
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.25rem' }}>
            <Link href="/shop" className="btn-secondary">
              VIEW ALL {products.length} COLOURS →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
