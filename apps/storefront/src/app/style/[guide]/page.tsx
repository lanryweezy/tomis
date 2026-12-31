import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { styleIntentHubs, nigerianCityHubs, getStyleHubBySlug } from '@/data/seo-hubs';
import { products } from '@/data/products';
import { StoreProductCard } from '@/components/StoreProductCard';

export function generateStaticParams() {
  return styleIntentHubs.map(hub => ({ guide: hub.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const { guide } = await params;
  const hub = getStyleHubBySlug(guide);
  if (!hub) return { title: 'Guide Not Found', robots: { index: false, follow: false } };

  const canonical = `https://tomis.fit/style/${hub.slug}`;
  return {
    title: hub.title,
    description: hub.metaDescription,
    keywords: hub.keywords,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'en_NG',
      url: canonical,
      title: `${hub.title} | TOMIS`,
      description: hub.metaDescription,
      images: [{ url: 'https://tomis.fit/og-image.jpg', width: 1200, height: 630, alt: hub.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${hub.title} | TOMIS`,
      description: hub.metaDescription,
      images: ['https://tomis.fit/og-image.jpg'],
    },
  };
}

export default async function StyleIntentHubPage({ params }: { params: Promise<{ guide: string }> }) {
  const { guide } = await params;
  const hub = getStyleHubBySlug(guide);
  if (!hub) notFound();

  const featuredProducts = hub.featuredSlugs
    .map(slug => products.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherGuides = styleIntentHubs.filter(g => g.slug !== hub.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: hub.title,
        description: hub.metaDescription,
        url: `https://tomis.fit/style/${hub.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tomis.fit' },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: 'https://tomis.fit/shop' },
          { '@type': 'ListItem', position: 3, name: hub.eyebrow, item: `https://tomis.fit/style/${hub.slug}` },
        ],
      },
      {
        '@type': 'ItemList',
        name: hub.title,
        itemListElement: featuredProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `https://tomis.fit/products/${p.slug}`,
          name: `${p.name} · ${p.variants[0]?.color}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: hub.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" style={{ padding: '0.95rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link href="/shop" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Shop</Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{hub.eyebrow}</span>
        </div>
      </nav>

      {/* Editorial Hero */}
      <section style={{ padding: 'clamp(3rem, 7vw, 5.25rem) 0', backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '920px' }}>
          <span className="section-eyebrow">{hub.eyebrow}</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>
            {hub.headline}
          </h1>
          <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '680px', marginBottom: '1.75rem' }}>
            {hub.intro}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link href="/shop" className="btn-accent">SHOP ALL 13 COLOURWAYS →</Link>
            <Link href="/size-guide" className="btn-secondary">FIND YOUR SIZE</Link>
          </div>
        </div>
      </section>

      {/* Shoppable Curated Selection */}
      <section style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.25rem' }}>
            <div>
              <span className="section-eyebrow">Recommended Rotation</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
                Shop the Signature Half-Collar
              </h2>
            </div>
            <Link href="/shop" className="btn-text">Explore all 13 colours →</Link>
          </div>

          <div className="shop-product-grid">
            {featuredProducts.map((product, index) => (
              <StoreProductCard key={product.id} product={product} priority={index < 3} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Authority Sections */}
      <section style={{ padding: 'clamp(3rem, 6vw, 4.75rem) 0', backgroundColor: 'var(--bg-elevated)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '880px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {hub.sections.map(sec => (
            <div key={sec.heading}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.45rem, 3.2vw, 2rem)', marginBottom: '0.65rem' }}>
                {sec.heading}
              </h2>
              <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs + Cross-Links */}
      <section style={{ padding: 'clamp(3rem, 6vw, 4.75rem) 0' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3.5vw, 2.15rem)', marginBottom: '1.25rem' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {hub.faqs.map(faq => (
              <details key={faq.q} open style={{ borderBottom: '1px solid var(--border)', padding: '1.15rem 0' }}>
                <summary style={{ fontWeight: 600, fontSize: '0.96rem', cursor: 'pointer', color: 'var(--text-primary)', listStyle: 'none' }}>
                  {faq.q}
                </summary>
                <p style={{ marginTop: '0.65rem', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
              More Style & Delivery Guides
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.25rem' }}>
              {otherGuides.map(item => (
                <Link
                  key={item.slug}
                  href={`/style/${item.slug}`}
                  style={{
                    padding: '0.45rem 0.9rem',
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.8rem',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  {item.eyebrow}
                </Link>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {nigerianCityHubs.slice(0, 5).map(city => (
                <Link
                  key={city.slug}
                  href={`/nigeria/${city.slug}`}
                  style={{ fontSize: '0.82rem', color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '4px' }}
                >
                  TOMIS in {city.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
