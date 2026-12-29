'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { StoreProductCard } from '@/components/StoreProductCard';

export default function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section id="signature-edit" className="section-spacing">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            gap: '1.25rem',
          }}
        >
          <div>
            <span className="section-eyebrow">The Signature Edit · ₦28,000 Each</span>
            <h2 className="section-title">
              ONE SILHOUETTE.<br />
              <span style={{ color: 'var(--accent)' }}>{products.length} MOODS.</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '430px', marginTop: '0.75rem' }}>
              Hover to preview on model and select your size for instant one-click bag addition.
            </p>
          </div>
          <Link href="/shop" className="btn-text">
            VIEW ALL {products.length} COLOURS →
          </Link>
        </div>

        <div className="product-grid">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <StoreProductCard product={product} priority={index < 2} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
