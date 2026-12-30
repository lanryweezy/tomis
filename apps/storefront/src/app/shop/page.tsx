'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { products, getUniqueColors } from '@/data/products';
import { StoreProductCard } from '@/components/StoreProductCard';

const uniqueColors = getUniqueColors();

const collectionTabs = [
  { id: 'all', label: 'All Shirts' },
  { id: 'essentials', label: 'Essentials' },
  { id: 'earth-tones', label: 'Earth Tones' },
  { id: 'bold', label: 'Bold' },
];

const collectionColorSlugs: Record<string, string[]> = {
  essentials: ['black', 'navy', 'cream', 'stone'],
  'earth-tones': ['olive', 'brown', 'terracotta', 'sage', 'sand'],
  bold: ['pink', 'lavender', 'burgundy', 'sky'],
};

type SortOption = 'featured' | 'rating' | 'name-asc' | 'name-desc';

function ShopCatalog({ initialCollection, initialColor }: { initialCollection: string; initialColor: string }) {
  const router = useRouter();
  const [selectedCollection, setSelectedCollection] = useState(initialCollection);
  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter(p => {
      const v = p.variants[0];
      const matchesColor = selectedColor === 'all' || v.colorSlug === selectedColor;
      const collectionSlugs = selectedCollection !== 'all' ? collectionColorSlugs[selectedCollection] : undefined;
      const matchesCollection = !collectionSlugs || collectionSlugs.includes(v.colorSlug);
      const matchesQuery =
        !q ||
        v.color.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q));
      return matchesColor && matchesCollection && matchesQuery;
    });

    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.variants[0].color.localeCompare(b.variants[0].color));
    if (sortBy === 'name-desc') return [...list].sort((a, b) => b.variants[0].color.localeCompare(a.variants[0].color));
    return list;
  }, [selectedColor, selectedCollection, searchQuery, sortBy]);

  const clearFilters = () => {
    setSelectedCollection('all');
    setSelectedColor('all');
    setSearchQuery('');
    setSortBy('featured');
    router.replace('/shop', { scroll: false });
  };

  const hasActiveFilters = selectedCollection !== 'all' || selectedColor !== 'all' || searchQuery.trim() !== '';

  return (
    <>
      {/* Obsidian Editorial Header */}
      <section
        style={{
          backgroundColor: 'var(--obsidian)',
          color: 'var(--obsidian-text)',
          padding: 'clamp(3rem, 7vw, 4.75rem) 0',
          borderBottom: '1px solid var(--obsidian-border)',
        }}
      >
        <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#8FB2FF' }}>
            THE SIGNATURE COLLECTION · ₦28,000
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 6vw, 4.5rem)', lineHeight: 0.94, color: '#FFFFFF' }}>
            HALF-COLLAR SHIRTS
          </h1>
          <p style={{ color: 'var(--obsidian-muted)', maxWidth: '520px', fontSize: '0.95rem' }}>
            {products.length} curated colourways crafted in Lagos from breathable 140 GSM combed cotton.
          </p>
        </div>
      </section>

      {/* Main Catalog */}
      <section style={{ padding: 'clamp(2rem, 5vw, 3.5rem) 0 5rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {/* Collection Pills + Search + Sort Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div role="tablist" aria-label="Filter by collection" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {collectionTabs.map(tab => {
                const active = selectedCollection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCollection(tab.id);
                      if (tab.id !== 'all' && selectedColor !== 'all' && !collectionColorSlugs[tab.id]?.includes(selectedColor)) {
                        setSelectedColor('all');
                      }
                    }}
                    style={{
                      padding: '0.5rem 1rem',
                      border: active ? '1px solid var(--text-primary)' : '1px solid var(--border-strong)',
                      backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                      color: active ? 'var(--bg)' : 'var(--text-primary)',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="shop-controls" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Filter by colour or mood..."
                aria-label="Filter shirts by keyword"
                style={{
                  minWidth: '200px',
                  padding: '0.55rem 0.85rem',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem',
                  outline: 'none',
                }}
              />
              <label htmlFor="shop-sort" className="sr-only">Sort products</label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortOption)}
                style={{
                  padding: '0.55rem 0.85rem',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="name-asc">Sort: Colour A–Z</option>
                <option value="name-desc">Sort: Colour Z–A</option>
              </select>
            </div>
          </div>

          {/* Active Results Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Showing <strong style={{ color: 'var(--text-primary)' }}>{filteredProducts.length}</strong> of {products.length} colourways
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--accent)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Reset all filters
              </button>
            )}
          </div>

          {/* Mobile Colour Dropdown */}
          <div className="shop-mobile-filter">
            <label
              htmlFor="shop-colour-filter"
              style={{ display: 'block', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}
            >
              Filter by Colour
            </label>
            <select
              id="shop-colour-filter"
              value={selectedColor}
              onChange={event => setSelectedColor(event.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
              }}
            >
              <option value="all">All Colours ({products.length})</option>
              {uniqueColors.map(color => (
                <option key={color.slug} value={color.slug}>
                  {color.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sidebar + Product Grid */}
          <div className="shop-results-layout">
            <aside className="shop-filter-sidebar" aria-label="Colour filters" style={{ width: '13.5rem', flexShrink: 0, position: 'sticky', top: '5.5rem' }}>
              <p style={{ fontSize: '0.66rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                Colourway
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <button
                  type="button"
                  onClick={() => setSelectedColor('all')}
                  aria-pressed={selectedColor === 'all'}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.42rem 0.6rem',
                    backgroundColor: selectedColor === 'all' ? 'var(--bg-elevated)' : 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                    color: selectedColor === 'all' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontWeight: selectedColor === 'all' ? 600 : 400,
                  }}
                >
                  <span
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: 'conic-gradient(#101114, #0B1F5E, #7A8065, #D4A5A5, #C67B5C, #101114)',
                      border: '1px solid var(--border-strong)',
                    }}
                  />
                  All Colours
                </button>
                {uniqueColors.map(color => {
                  const active = selectedColor === color.slug;
                  return (
                    <button
                      key={color.slug}
                      type="button"
                      onClick={() => setSelectedColor(color.slug)}
                      aria-pressed={active}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.42rem 0.6rem',
                        backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '0.84rem',
                        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      <span
                        style={{
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          backgroundColor: color.code,
                          border: active ? '2px solid var(--accent)' : '1px solid var(--border-strong)',
                          flexShrink: 0,
                        }}
                      />
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </aside>

            {filteredProducts.length > 0 ? (
              <div className="shop-product-grid">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                  >
                    <StoreProductCard product={product} priority={index < 3} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div style={{ flex: 1, padding: '4.5rem 1.5rem', textAlign: 'center', border: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                  No shirts match this combination
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  Reset filters to explore all {products.length} signature Tomis colourways.
                </p>
                <button type="button" onClick={clearFilters} className="btn-primary">
                  VIEW ALL {products.length} COLOURS
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function ShopPageContent() {
  const searchParams = useSearchParams();
  const urlCollection = searchParams.get('collection');
  const urlColor = searchParams.get('color');

  const resolvedInitialCollection = urlCollection && collectionColorSlugs[urlCollection] ? urlCollection : 'all';
  const resolvedInitialColor =
    urlColor && uniqueColors.some(c => c.slug === urlColor)
      ? urlColor
      : urlCollection && !collectionColorSlugs[urlCollection] && uniqueColors.some(c => c.slug === urlCollection)
        ? urlCollection
        : 'all';

  return (
    <ShopCatalog
      key={`${resolvedInitialCollection}:${resolvedInitialColor}`}
      initialCollection={resolvedInitialCollection}
      initialColor={resolvedInitialColor}
    />
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
      <ShopPageContent />
    </Suspense>
  );
}
