'use client';

import { useState } from 'react';
import Link from 'next/link';

const rows = [
  { size: 'S', chestCm: '96 – 101', chestIn: '38 – 40', shoulderCm: '44', shoulderIn: '17.3', lengthCm: '71', lengthIn: '28.0', sleeveCm: '62', sleeveIn: '24.4' },
  { size: 'M', chestCm: '102 – 107', chestIn: '40 – 42', shoulderCm: '46', shoulderIn: '18.1', lengthCm: '73', lengthIn: '28.7', sleeveCm: '63.5', sleeveIn: '25.0' },
  { size: 'L', chestCm: '108 – 113', chestIn: '42.5 – 44.5', shoulderCm: '48', shoulderIn: '18.9', lengthCm: '75', lengthIn: '29.5', sleeveCm: '65', sleeveIn: '25.6' },
  { size: 'XL', chestCm: '114 – 120', chestIn: '45 – 47', shoulderCm: '50', shoulderIn: '19.7', lengthCm: '77', lengthIn: '30.3', sleeveCm: '66.5', sleeveIn: '26.2' },
  { size: 'XXL', chestCm: '121 – 128', chestIn: '47.5 – 50.5', shoulderCm: '52', shoulderIn: '20.5', lengthCm: '79', lengthIn: '31.1', sleeveCm: '68', sleeveIn: '26.8' },
];

export default function SizeGuidePage() {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [chestInput, setChestInput] = useState('');

  const recommendedSize = (() => {
    const val = parseFloat(chestInput);
    if (Number.isNaN(val) || val <= 0) return null;
    const cm = unit === 'cm' ? val : val * 2.54;
    if (cm < 101.5) return 'S';
    if (cm < 107.5) return 'M';
    if (cm < 113.5) return 'L';
    if (cm < 120.5) return 'XL';
    return 'XXL';
  })();

  return (
    <section className="section-spacing">
      <div className="container" style={{ maxWidth: '880px', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <header>
          <span className="section-eyebrow">Fit & Measurements</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 3.8rem)' }}>SIZE GUIDE</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.75, marginTop: '0.85rem', maxWidth: '640px' }}>
            Every Tomis Half-Collar Shirt is tailored in a relaxed-modern silhouette that fits true to size — clean through the shoulders with breathable ease through the chest.
          </p>
        </header>

        {/* Unit Toggle + Chart */}
        <div style={{ border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)', padding: 'clamp(1.25rem, 3vw, 2rem)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>Garment Measurements</h2>
            <div role="group" aria-label="Measurement unit" style={{ display: 'inline-flex', border: '1px solid var(--border-strong)' }}>
              {(['cm', 'in'] as const).map(u => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  aria-pressed={unit === u}
                  style={{
                    padding: '0.45rem 1rem',
                    border: 'none',
                    backgroundColor: unit === u ? 'var(--text-primary)' : 'transparent',
                    color: unit === u ? 'var(--bg)' : 'var(--text-primary)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {u === 'cm' ? 'Centimetres (cm)' : 'Inches (in)'}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                  <th style={{ padding: '0.75rem 0.6rem' }}>Size</th>
                  <th style={{ padding: '0.75rem 0.6rem' }}>Chest ({unit})</th>
                  <th style={{ padding: '0.75rem 0.6rem' }}>Shoulder ({unit})</th>
                  <th style={{ padding: '0.75rem 0.6rem' }}>Body Length ({unit})</th>
                  <th style={{ padding: '0.75rem 0.6rem' }}>Sleeve ({unit})</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr
                    key={row.size}
                    style={{
                      borderBottom: '1px solid var(--border)',
                      backgroundColor: recommendedSize === row.size ? 'var(--bg-elevated)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '0.75rem 0.6rem', fontWeight: 700 }}>{row.size}</td>
                    <td style={{ padding: '0.75rem 0.6rem', color: 'var(--text-secondary)' }}>{unit === 'cm' ? row.chestCm : row.chestIn}</td>
                    <td style={{ padding: '0.75rem 0.6rem', color: 'var(--text-secondary)' }}>{unit === 'cm' ? row.shoulderCm : row.shoulderIn}</td>
                    <td style={{ padding: '0.75rem 0.6rem', color: 'var(--text-secondary)' }}>{unit === 'cm' ? row.lengthCm : row.lengthIn}</td>
                    <td style={{ padding: '0.75rem 0.6rem', color: 'var(--text-secondary)' }}>{unit === 'cm' ? row.sleeveCm : row.sleeveIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive Size Finder */}
        <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div style={{ flex: '1 1 260px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.35rem' }}>Instant Size Finder</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Enter your chest measurement in {unit === 'cm' ? 'centimetres (e.g. 104)' : 'inches (e.g. 41)'} for an instant recommendation.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <input
              type="number"
              inputMode="decimal"
              value={chestInput}
              onChange={e => setChestInput(e.target.value)}
              placeholder={unit === 'cm' ? 'Chest in cm' : 'Chest in inches'}
              aria-label={`Chest measurement in ${unit}`}
              style={{
                width: '165px',
                padding: '0.7rem 0.85rem',
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
              }}
            />
            {recommendedSize && (
              <div style={{ padding: '0.65rem 1rem', backgroundColor: 'var(--navy)', color: '#FFFFFF', fontSize: '0.84rem', fontWeight: 600 }}>
                Recommended: Size {recommendedSize}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/shop" className="btn-accent">SHOP ALL SHIRTS →</Link>
          <Link href="/returns" className="btn-secondary">FREE 14-DAY EXCHANGES</Link>
        </div>
      </div>
    </section>
  );
}
