'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import { products, formatPrice } from '@/data/products';

const quickTags = ['Black', 'Navy', 'Olive', 'Dusty Pink', 'Burgundy', 'Essentials', 'Earth Tones', 'Evening'];

export default function SearchModal() {
  const { isSearchOpen, openSearch, closeSearch } = useCart();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isSearchOpen) closeSearch();
        else openSearch();
      } else if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    document.addEventListener('keydown', onGlobalKey);
    return () => document.removeEventListener('keydown', onGlobalKey);
  }, [isSearchOpen, openSearch, closeSearch]);

  useEffect(() => {
    if (!isSearchOpen) return;
    document.body.style.overflow = 'hidden';
    const id = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      clearTimeout(id);
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(p => {
      const v = p.variants[0];
      return (
        p.name.toLowerCase().includes(q) ||
        v.color.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1900,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 'clamp(1rem, 6vh, 4rem) 1rem',
          }}
        >
          <div
            onClick={closeSearch}
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(10, 12, 16, 0.56)', backdropFilter: 'blur(6px)' }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Tomis collection"
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '720px',
              maxHeight: '82vh',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-strong)',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.28)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Search Input Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.75">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search colours, moods, or collections (e.g. Navy, Earth Tones, Evening)..."
                aria-label="Search shirts"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.95rem',
                  color: 'var(--text-primary)',
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                style={{
                  padding: '0.25rem 0.55rem',
                  border: '1px solid var(--border-strong)',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  fontSize: '0.68rem',
                  cursor: 'pointer',
                }}
              >
                ESC
              </button>
            </div>

            {/* Quick filter chips */}
            <div style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
                Popular:
              </span>
              {quickTags.map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  style={{
                    padding: '0.3rem 0.7rem',
                    border: '1px solid var(--border-strong)',
                    background: query.toLowerCase() === tag.toLowerCase() ? 'var(--text-primary)' : 'transparent',
                    color: query.toLowerCase() === tag.toLowerCase() ? 'var(--bg)' : 'var(--text-secondary)',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results */}
            <div style={{ padding: '1.25rem', overflowY: 'auto', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                  {query ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Signature Colourways'}
                </span>
                <Link href="/shop" onClick={closeSearch} style={{ fontSize: '0.74rem', color: 'var(--accent)', textDecoration: 'underline' }}>
                  View all {products.length} shirts →
                </Link>
              </div>

              {results.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                  <p style={{ fontWeight: 500, marginBottom: '0.35rem' }}>No shirts matched &ldquo;{query}&rdquo;</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Try searching by colour like Black, Navy, Olive, Terracotta, or Burgundy.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.85rem' }}>
                  {results.map(product => {
                    const variant = product.variants[0];
                    return (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={closeSearch}
                        style={{
                          textDecoration: 'none',
                          color: 'inherit',
                          display: 'block',
                          border: '1px solid var(--border)',
                          backgroundColor: 'var(--bg)',
                          transition: 'border-color 0.2s',
                        }}
                      >
                        <div style={{ position: 'relative', aspectRatio: '3 / 4', backgroundColor: 'var(--bg-elevated)', overflow: 'hidden' }}>
                          <Image src={variant.images[0].src} alt={variant.images[0].alt} fill sizes="200px" style={{ objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '0.7rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                            <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: variant.colorCode, border: '1px solid var(--border-strong)' }} />
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{variant.color}</span>
                          </div>
                          <p style={{ fontSize: '0.84rem', fontWeight: 600 }}>{product.name}</p>
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{formatPrice(variant.price)}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
