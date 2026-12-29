'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (pathname === '/checkout' || pathname === '/checkout/verify') {
    return null;
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(prev => !prev)}
        className="floating-action-btn"
        style={{
          position: 'fixed',
          bottom: '1.25rem',
          right: '1.25rem',
          width: '2.9rem',
          height: '2.9rem',
          backgroundColor: 'var(--whatsapp-green)',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1100,
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.35)',
        }}
        aria-label={isOpen ? 'Close WhatsApp Concierge' : 'Open WhatsApp Concierge'}
        aria-expanded={isOpen}
        aria-controls="whatsapp-chat-panel"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-chat-panel"
            role="region"
            aria-label="Tomis WhatsApp Concierge"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            style={{
              position: 'fixed',
              bottom: '4.75rem',
              right: '1.25rem',
              width: 'min(320px, calc(100vw - 3rem))',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '10px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.22)',
              overflow: 'hidden',
              zIndex: 1150,
              border: '1px solid var(--border-strong)',
            }}
          >
            <div style={{ backgroundColor: 'var(--whatsapp-dark)', padding: '1rem', color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  T
                </div>
                <div>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600 }}>Tomis Concierge</p>
                  <p style={{ fontSize: '0.72rem', opacity: 0.85 }}>Lagos Studio · Fast replies</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat panel"
                style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', fontSize: '1rem' }}
              >
                ✕
              </button>
            </div>
            <div style={{ padding: '1rem' }}>
              <div style={{ backgroundColor: 'var(--whatsapp-light)', padding: '0.75rem 0.95rem', borderRadius: '0 10px 10px 10px', marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.82rem', color: '#111216', lineHeight: 1.5 }}>
                  Hi! Need help choosing a size, colour pairing, or Lagos same-day delivery?
                </p>
              </div>
              <a
                href="https://wa.me/2349033967809?text=Hi%20Tomis!%20I%20would%20love%20help%20choosing%20a%20Half-Collar%20Shirt."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '0.75rem',
                  backgroundColor: 'var(--whatsapp-green)',
                  color: '#FFFFFF',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Start WhatsApp Chat ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
