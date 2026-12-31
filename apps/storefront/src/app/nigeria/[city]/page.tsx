import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { nigerianCityHubs, styleIntentHubs, getCityHubBySlug } from '@/data/seo-hubs';
import { products } from '@/data/products';
import { StoreProductCard } from '@/components/StoreProductCard';

export function generateStaticParams() {
  return nigerianCityHubs.map(hub => ({ city: hub.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const hub = getCityHubBySlug(city);
  if (!hub) return { title: 'Location Not Found', robots: { index: false, follow: false } };

  const canonical = `https://tomis.fit/nigeria/${hub.slug}`;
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

export default async function NigerianCityHubPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const hub = getCityHubBySlug(city);
  if (!hub) notFound();

  const featuredProducts = hub.featuredSlugs
    .map(slug => products.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherCities = nigerianCityHubs.filter(c => c.slug !== hub.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: hub.title,
        description: hub.metaDescription,
        url: `https://tomis.fit/nigeria/${hub.slug}`,
        areaServed: { '@type': 'City', name: hub.city },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tomis.fit' },
          { '@type': 'ListItem', position: 2, name: 'Shop Nigeria', item: 'https://tomis.fit/shop' },
          { '@type': 'ListItem', position: 3, name: hub.city, item: `https://tomis.fit/nigeria/${hub.slug}` },
        ],
      },
      {
        '@type': 'ItemList',
        name: `TOMIS Half-Collar Shirts in ${hub.city}`,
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
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{hub.city}</span>
        </div>
      </nav>

      {/* City Hero Header */}
      <section style={{ padding: 'clamp(3rem, 7vw, 5.25rem) 0', backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <span className="section-eyebrow">{hub.eyebrow}</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>
            {hub.headline}
          </h1>
          <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '680px', marginBottom: '1.75rem' }}>
            {hub.intro}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
            <div style={{ padding: '1.1rem 1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Delivery Window
              </p>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{hub.deliveryWindow}</p>
            </div>
            <div style={{ padding: '1.1rem 1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Shipping Rates
              </p>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{hub.deliveryRate}</p>
            </div>
            <div style={{ padding: '1.1rem 1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                First Order Code
              </p>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Use TOMIS10 for 10% Off</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link href="/shop" className="btn-accent">SHOP ALL 13 COLOURWAYS →</Link>
            <Link href="/size-guide" className="btn-secondary">SIZE & FIT GUIDE</Link>
          </div>
        </div>
      </section>

      {/* Featured City Rotation */}
      <section style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.25rem' }}>
            <div>
              <span className="section-eyebrow">Curated for {hub.city}</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
                Top Half-Collar Picks in {hub.city}
              </h2>
            </div>
            <Link href="/shop" className="btn-text">View all 13 colours →</Link>
          </div>

          <div className="shop-product-grid">
            {featuredProducts.map((product, index) => (
              <StoreProductCard key={product.id} product={product} priority={index < 3} />
            ))}
          </div>
        </div>
      </section>

      {/* Local Editorial & Areas Served */}
      <section style={{ padding: 'clamp(3rem, 6vw, 4.75rem) 0', backgroundColor: 'var(--bg-elevated)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', marginBottom: '1.25rem' }}>
            Why Men in {hub.city} Choose TOMIS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
            {hub.storyParagraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Popular Delivery Areas in {hub.city}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {hub.neighborhoods.map(area => (
              <span
                key={area}
                style={{
                  padding: '0.4rem 0.85rem',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                  fontSize: '0.8rem',
                  color: 'var(--text-primary)',
                }}
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* City FAQs */}
      <section style={{ padding: 'clamp(3rem, 6vw, 4.75rem) 0' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', marginBottom: '1.5rem' }}>
            {hub.city} Delivery & Sizing FAQs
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

          {/* Internal SEO Cross-Links */}
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
              Explore TOMIS Across Nigeria
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
              {otherCities.map(item => (
                <Link
                  key={item.slug}
                  href={`/nigeria/${item.slug}`}
                  style={{
                    padding: '0.45rem 0.9rem',
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.8rem',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  {item.city}
                </Link>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem' }}>
              {styleIntentHubs.slice(0, 3).map(guide => (
                <Link
                  key={guide.slug}
                  href={`/style/${guide.slug}`}
                  style={{ fontSize: '0.82rem', color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '4px' }}
                >
                  {guide.title.split('|')[0].trim()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
