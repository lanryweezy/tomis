'use client';
import { marqueeItems } from '@/data/constants';

export default function MarqueeStrip() {
  return (
    <div style={{ overflow: 'hidden', padding: '1.15rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg-elevated)' }}>
      <div className="marquee">
        <div className="marquee-content">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              style={{
                padding: '0 2.25rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                whiteSpace: 'nowrap',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: 'var(--text-secondary)',
              }}
            >
              <span style={{ width: '5px', height: '5px', backgroundColor: 'var(--accent)', borderRadius: '50%', display: 'inline-block' }} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
