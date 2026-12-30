'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import { navItems, shopByColour } from '@/data/constants';

export default function TomisNav() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const { itemCount, openCart, openSearch, wishlistIds } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const isMobileOpen = mobileOpenPath === pathname;
  const setIsMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof open === 'function' ? open(isMobileOpen) : open;
    setMobileOpenPath(next ? (pathname || '/') : null);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpenPath(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Announcement bar: always crisp white on deep Tomis Navy */}
      <div
        style={{
          backgroundColor: 'var(--navy)',
          color: 'var(--navy-text)',
          padding: '0.5rem 1rem',
          fontSize: '0.64rem',
          letterSpacing: '0.18em',
          fontWeight: 500,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          <span>FREE LAGOS DELIVERY ON ORDERS OVER ₦50,000</span>
          <span className="hidden md:inline" style={{ opacity: 0.45 }}>•</span>
          <span className="hidden md:inline">14-DAY FREE SIZE EXCHANGES</span>
          <span className="hidden lg:inline" style={{ opacity: 0.45 }}>•</span>
          <span className="hidden lg:inline">USE CODE TOMIS10 FOR 10% OFF</span>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={isScrolled ? 'glass' : ''}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1200,
          backgroundColor: isScrolled ? undefined : 'var(--bg)',
          borderBottom: isScrolled ? undefined : '1px solid var(--border)',
          transition: 'background-color 0.3s ease, border-color 0.3s ease',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: isScrolled ? '3.75rem' : '4.5rem',
            transition: 'height 0.3s ease',
            gap: '1rem',
          }}
        >
          {/* Left: Mobile hamburger + Brand Wordmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => setIsMobileOpen(prev => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="nav-mobile-toggle"
              style={{
                width: '2.5rem',
                height: '2.5rem',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
              }}
            >
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                {isMobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
              </svg>
            </button>

            <Link
              href="/"
              aria-label="TOMIS Home"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'baseline', gap: '0.4rem' }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: isScrolled ? '1.45rem' : '1.7rem',
                  color: 'var(--text-primary)',
                  fontStyle: 'italic',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  transition: 'font-size 0.3s ease',
                }}
              >
                Tomis
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(item => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-underline"
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    padding: '0.25rem 0',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Theme, Account/Wishlist, Bag Drawer */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search shirts"
              title="Search (⌘K)"
              style={{
                width: '2.4rem',
                height: '2.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
              }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            <button
              type="button"
              onClick={toggle}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              style={{
                width: '2.4rem',
                height: '2.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
              }}
            >
              {theme === 'light' ? (
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              )}
            </button>

            <Link
              href="/account"
              aria-label={wishlistIds.length > 0 ? `Account and ${wishlistIds.length} saved items` : 'Account'}
              title="Account & Wishlist"
              style={{
                position: 'relative',
                width: '2.4rem',
                height: '2.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                textDecoration: 'none',
              }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {wishlistIds.length > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '5px',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: '#C81E1E',
                  }}
                />
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}
              title="Shopping Bag"
              style={{
                position: 'relative',
                width: '2.4rem',
                height: '2.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-primary)',
              }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {itemCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '1px',
                    right: '1px',
                    minWidth: '17px',
                    height: '17px',
                    padding: '0 4px',
                    backgroundColor: 'var(--accent)',
                    color: '#FFFFFF',
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, zIndex: 1700 }}>
            <div
              style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(10, 12, 16, 0.5)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '86vw',
                maxWidth: '340px',
                backgroundColor: 'var(--bg)',
                padding: '1.75rem',
                overflowY: 'auto',
                borderRight: '1px solid var(--border-strong)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '2rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <span className="font-display" style={{ fontSize: '1.6rem', fontStyle: 'italic', color: 'var(--text-primary)' }}>
                    Tomis
                  </span>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setIsMobileOpen(false)}
                    style={{ background: 'none', border: '1px solid var(--border)', width: '2.25rem', height: '2.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
                  >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 6l12 12M6 18L18 6" />
                    </svg>
                  </button>
                </div>

                <nav aria-label="Mobile menu links" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  {navItems.map((item, i) => (
                    <motion.div key={item.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        aria-current={pathname === item.href ? 'page' : undefined}
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.65rem',
                          color: pathname === item.href ? 'var(--accent)' : 'var(--text-primary)',
                          textDecoration: 'none',
                          display: 'block',
                        }}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1.75rem 0' }} />

                <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                  Shop by Colour
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {shopByColour.map(c => (
                    <Link
                      key={c.label}
                      href={c.href}
                      onClick={() => setIsMobileOpen(false)}
                      style={{
                        minHeight: '38px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.45rem 0.85rem',
                        border: '1px solid var(--border-strong)',
                        fontSize: '0.78rem',
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                      }}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border)' }}>
                <Link href="/account" onClick={() => setIsMobileOpen(false)} style={{ minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: '0.88rem', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>
                  Account & Wishlist ({wishlistIds.length})
                </Link>
                <Link href="/size-guide" onClick={() => setIsMobileOpen(false)} style={{ minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                  Size Guide
                </Link>
                <button
                  type="button"
                  onClick={toggle}
                  style={{ minHeight: '44px', display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.88rem', padding: 0, textAlign: 'left' }}
                >
                  Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
