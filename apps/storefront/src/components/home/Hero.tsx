import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      className="hero-fullbleed"
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: '#0A0E18',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Full-Bleed Hero Campaign Image — instant SSR LCP paint */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src="/images/lifestyle/hero-olive-ikoyi.jpg"
          alt="Model wearing Tomis Half-Collar Shirt in Olive at an Ikoyi Lagos architectural villa"
          fill
          priority
          fetchPriority="high"
          quality={82}
          sizes="100vw"
          className="hero-bg-image"
          style={{ objectFit: 'cover' }}
        />
      </div>

      {/* Directional Editorial Scrim for Crisp Typography Legibility */}
      <div className="hero-scrim" aria-hidden="true" />

      {/* Editorial Copy & CTAs */}
      <div className="container hero-content-wrap">
        <div className="hero-copy">
          <h1 className="text-display" style={{ color: '#FFFFFF' }}>
            THE SHIRT<br />
            <span style={{ color: '#E8DFD1' }}>YOU LIVE IN.</span>
          </h1>

          <p
            style={{
              fontSize: '1.04rem',
              lineHeight: 1.75,
              color: 'rgba(255, 255, 255, 0.88)',
              maxWidth: '470px',
              textShadow: '0 1px 12px rgba(0, 0, 0, 0.25)',
            }}
          >
            Our signature mandarin half-collar shirt, tailored in Lagos from breathable 140 GSM combed cotton. Effortless from morning boardrooms to late-night dinners.
          </p>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
            <Link href="/shop" className="hero-btn-primary">
              SHOP THE COLLECTION →
            </Link>
            <Link href="#signature-edit" className="hero-btn-secondary">
              EXPLORE COLOURS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
