import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <div style={{ maxWidth: '520px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(5.5rem, 16vw, 8.5rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            color: 'var(--text-primary)',
            opacity: 0.14,
            margin: 0,
          }}
        >
          404
        </p>
        <span className="section-eyebrow">Page Not Found</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.1, margin: 0 }}>
          This look has moved on
        </h1>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '400px', margin: 0 }}>
          The page you are looking for does not exist or may have been updated. Explore the 13 signature half-collar colourways instead.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginTop: '0.5rem' }}>
          <Link href="/shop" className="btn-primary">
            Shop Collection
          </Link>
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
