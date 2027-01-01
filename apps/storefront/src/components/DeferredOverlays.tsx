'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useCart } from '@/hooks/useCart';

const CartDrawer = dynamic(() => import('@/components/CartDrawer'), { ssr: false });
const SearchModal = dynamic(() => import('@/components/SearchModal'), { ssr: false });
const BackToTop = dynamic(() => import('@/components/BackToTop'), { ssr: false });
const WhatsAppChat = dynamic(() => import('@/components/WhatsAppChat'), { ssr: false });
const NewsletterPopup = dynamic(() => import('@/components/NewsletterPopup'), { ssr: false });
const MarketingPixels = dynamic(() => import('@/components/MarketingPixels'), { ssr: false });

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600;700&display=swap';

export default function DeferredOverlays() {
  const { isCartOpen, isSearchOpen, openSearch } = useCart();

  // Load Google Fonts asynchronously after first paint so external font CSS never blocks FCP/LCP
  useEffect(() => {
    if (document.getElementById('tomis-google-fonts')) return;
    const link = document.createElement('link');
    link.id = 'tomis-google-fonts';
    link.rel = 'stylesheet';
    link.href = GOOGLE_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  // Preserve Cmd+K / Ctrl+K shortcut while keeping SearchModal code-split until opened
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openSearch]);

  return (
    <>
      {isCartOpen && <CartDrawer />}
      {isSearchOpen && <SearchModal />}
      <BackToTop />
      <WhatsAppChat />
      <NewsletterPopup />
      <MarketingPixels />
    </>
  );
}
