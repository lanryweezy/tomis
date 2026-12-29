import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { journalArticles } from '@/data/constants';
import { getProductBySlug, formatPrice } from '@/data/products';

export function generateStaticParams() {
  return journalArticles.map(article => ({ slug: article.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find(a => a.id === slug);
  if (!article) {
    return { title: 'Article Not Found', robots: { index: false, follow: false } };
  }

  const imageUrl = `https://tomis.fit${article.image}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `https://tomis.fit/journal/${article.id}` },
    openGraph: {
      type: 'article',
      title: `${article.title} | TOMIS Journal`,
      description: article.excerpt,
      url: `https://tomis.fit/journal/${article.id}`,
      images: [{ url: imageUrl, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} | TOMIS Journal`,
      description: article.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = journalArticles.find(a => a.id === slug);

  if (!article) {
    return (
      <section style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '520px' }}>
          <span className="section-eyebrow">Journal</span>
          <h1 className="section-title" style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Article Not Found</h1>
          <Link href="/journal" className="btn-primary">← BACK TO JOURNAL</Link>
        </div>
      </section>
    );
  }

  const featuredProduct = getProductBySlug(article.featuredProductSlug);
  const moreStories = journalArticles.filter(a => a.id !== article.id).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `https://tomis.fit${article.image}`,
    author: { '@type': 'Organization', name: 'TOMIS Editorial' },
    publisher: {
      '@type': 'Organization',
      name: 'TOMIS',
      logo: { '@type': 'ImageObject', url: 'https://tomis.fit/icon-512.png' },
    },
    mainEntityOfPage: `https://tomis.fit/journal/${article.id}`,
  };

  return (
    <article style={{ padding: 'clamp(2rem, 5vw, 4rem) 0 5rem' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <div className="container" style={{ maxWidth: '860px' }}>
        <nav aria-label="Journal breadcrumb" style={{ marginBottom: '1.75rem' }}>
          <Link href="/journal" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>
            ← All Journal Stories
          </Link>
        </nav>

        <header style={{ marginBottom: '2rem' }}>
          <span className="section-eyebrow">
            {article.category} · {article.date} · {article.readTime}
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 5.5vw, 3.6rem)', lineHeight: 1.02, marginBottom: '1rem' }}>
            {article.title}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {article.excerpt}
          </p>
        </header>

        <div style={{ position: 'relative', aspectRatio: '16 / 10', backgroundColor: 'var(--bg-elevated)', marginBottom: '2.5rem', overflow: 'hidden' }}>
          <Image src={article.image} alt={article.title} fill priority sizes="(max-width: 900px) 100vw, 860px" style={{ objectFit: 'cover', objectPosition: 'center 25%' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.45rem', fontSize: '1.03rem', lineHeight: 1.85, color: 'var(--text-primary)' }}>
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Shop the Featured Shirt */}
        {featuredProduct && (
          <div
            style={{
              marginTop: '3.25rem',
              padding: '1.5rem',
              border: '1px solid var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
              <div style={{ width: '4.5rem', height: '5.75rem', position: 'relative', backgroundColor: 'var(--bg-elevated)', flexShrink: 0, overflow: 'hidden' }}>
                <Image src={featuredProduct.variants[0].images[0].src} alt={featuredProduct.variants[0].color} fill sizes="5rem" style={{ objectFit: 'cover' }} />
              </div>
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>Featured in This Story</span>
                <p style={{ fontWeight: 600, fontSize: '1rem' }}>
                  {featuredProduct.name} · {featuredProduct.variants[0].color}
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  {formatPrice(featuredProduct.variants[0].price)} · 140 GSM Combed Cotton
                </p>
              </div>
            </div>
            <Link href={`/products/${featuredProduct.slug}`} className="btn-accent">
              SHOP THIS SHIRT →
            </Link>
          </div>
        )}

        {/* More Stories */}
        <div style={{ marginTop: '4rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginBottom: '1.5rem' }}>
            Continue Reading
          </h2>
          <div className="related-grid">
            {moreStories.map(story => (
              <Link key={story.id} href={`/journal/${story.id}`} style={{ textDecoration: 'none', color: 'inherit', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)', display: 'block' }}>
                <div className="img-hover" style={{ aspectRatio: '4 / 3', backgroundColor: 'var(--bg-elevated)' }}>
                  <Image src={story.image} alt={story.title} fill sizes="(max-width: 768px) 50vw, 280px" style={{ objectFit: 'cover', objectPosition: 'center 20%' }} />
                </div>
                <div style={{ padding: '0.95rem' }}>
                  <span style={{ fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                    {story.category}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', marginTop: '0.25rem', lineHeight: 1.2 }}>
                    {story.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
