import { marqueeItems } from '@/data/constants';

export default function MarqueeStrip() {
  return (
    <div
      style={{
        overflow: 'hidden',
        padding: '1.05rem 0',
        backgroundColor: 'var(--navy)',
        color: 'var(--navy-text)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="animate-marquee" style={{ display: 'flex', width: 'max-content', gap: '3.25rem' }}>
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span
            key={i}
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              opacity: 0.9,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3.25rem',
            }}
          >
            <span>{item}</span>
            <span aria-hidden="true" style={{ opacity: 0.35 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
