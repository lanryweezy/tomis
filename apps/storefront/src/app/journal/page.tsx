'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { journalArticles } from '@/data/constants';

export default function JournalPage() {
  const featured = journalArticles[0];
  const rest = journalArticles.slice(1);

  return (
    <>
      <section style={{ backgroundColor: 'var(--obsidian)', color: 'var(--obsidian-text)', padding: 'clamp(3rem, 7vw, 4.75rem) 0' }}>
        <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#8FB2FF' }}>
            STORIES & STYLE
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 6vw, 4.5rem)', lineHeight: 0.94, color: '#FFFFFF' }}>
            JOURNAL
          </h1>
          <p style={{ color: 'var(--obsidian-muted)', maxWidth: '480px', fontSize: '0.95rem' }}>
            Notes on craft, Lagos tailoring, and building a calmer, sharper wardrobe.
          </p>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {/* Featured Article */}
          <Link href={`/journal/${featured.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <article className="journal-featured-grid" style={{ border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)', overflow: 'hidden' }}>
              <div className="img-hover" style={{ aspectRatio: '4 / 3', backgroundColor: 'var(--bg-elevated)' }}>
                <Image src={featured.image} alt={featured.title} fill priority sizes="(max-width: 768px) 100vw, 55vw" style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ padding: 'clamp(1.5rem, 4vw, 3rem)', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                  {featured.category} · {featured.date}
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', lineHeight: 1.05 }}>
                  {featured.title}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                  {featured.excerpt}
                </p>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{featured.readTime}</span>
                <span style={{ fontSize: '0.74rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', marginTop: '0.4rem' }}>
                  Read Article →
                </span>
              </div>
            </article>
          </Link>

          {/* Remaining Articles */}
          <div className="journal-grid">
            {rest.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <Link href={`/journal/${article.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                  <div className="img-hover" style={{ aspectRatio: '4 / 3', backgroundColor: 'var(--bg-elevated)' }}>
                    <Image src={article.image} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: 'center 20%' }} />
                  </div>
                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                    <span style={{ fontSize: '0.64rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                      {article.category}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', lineHeight: 1.15 }}>
                      {article.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
                      {article.excerpt}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                      {article.date} · {article.readTime}
                    </p>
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
