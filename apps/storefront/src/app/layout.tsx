import type { Metadata, Viewport } from 'next';
import './globals.css';
import TomisNav from '@/components/TomisNav';
import TomisFooter from '@/components/TomisFooter';
import CartDrawer from '@/components/CartDrawer';
import SearchModal from '@/components/SearchModal';
import BackToTop from '@/components/BackToTop';
import PageTransition from '@/components/PageTransition';
import { ToastProvider } from '@/components/ui/Toast';
import WhatsAppChat from '@/components/WhatsAppChat';
import NewsletterPopup from '@/components/NewsletterPopup';
import MarketingPixels from '@/components/MarketingPixels';
import { MotionProvider } from '@/components/MotionProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { CartProvider } from '@/hooks/useCart';
import { Analytics } from '@vercel/analytics/next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tomis.fit';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1633' },
  ],
};

export const metadata: Metadata = {
  title: { default: 'TOMIS | The Signature Half-Collar Shirt', template: '%s | TOMIS' },
  description:
    'The signature TOMIS mandarin half-collar shirt in 13 curated colourways. Tailored in Lagos from breathable 140 GSM combed cotton. ₦28,000 each with free delivery over ₦50,000.',
  keywords: [
    'tomis',
    'tomis shirt',
    'half-collar shirt',
    'mandarin collar shirt nigeria',
    'lagos menswear',
    'nigerian luxury menswear',
    'african smart casual',
    '140 gsm cotton shirt',
    'buy shirts in lagos',
  ],
  applicationName: 'TOMIS',
  category: 'fashion',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-NG': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE_URL,
    siteName: 'TOMIS',
    title: 'TOMIS | The Signature Half-Collar Shirt',
    description:
      '13 curated colourways. Breathable 140 GSM combed cotton. Tailored in Lagos for the life you actually live.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TOMIS | The Shirt You Live In. 13 curated half-collar colourways crafted in Lagos.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOMIS | The Signature Half-Collar Shirt',
    description:
      '13 curated colourways. Breathable 140 GSM combed cotton crafted in Lagos. ₦28,000 each.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ClothingStore'],
        '@id': `${SITE_URL}/#organization`,
        name: 'TOMIS',
        alternateName: 'TOMIS Lagos',
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description:
          'Modern Nigerian luxury menswear house crafting the signature 140 GSM combed cotton mandarin half-collar shirt in Lagos, Nigeria.',
        priceRange: '₦28,000',
        currenciesAccepted: 'NGN',
        paymentAccepted: 'Flutterwave, Paystack, Card, Bank Transfer, USSD, Pay on Delivery',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lagos',
          addressRegion: 'Lagos State',
          addressCountry: 'NG',
        },
        areaServed: [
          { '@type': 'Country', name: 'Nigeria' },
          { '@type': 'City', name: 'Lagos' },
          { '@type': 'City', name: 'Abuja' },
          { '@type': 'City', name: 'Port Harcourt' },
          { '@type': 'City', name: 'Ibadan' },
          { '@type': 'City', name: 'Kano' },
          { '@type': 'City', name: 'Enugu' },
        ],
        sameAs: ['https://www.instagram.com/tomis_inc/'],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+234-903-396-7809',
          email: 'hello@tomis.ng',
          contactType: 'customer support',
          areaServed: 'NG',
          availableLanguage: 'en',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'TOMIS',
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <CartProvider>
            <ToastProvider>
              <TomisNav />
              <PageTransition>
                <ErrorBoundary>
                  <main id="main-content" tabIndex={-1} style={{ outline: 'none', minHeight: '60vh' }}>
                    {children}
                  </main>
                </ErrorBoundary>
              </PageTransition>
              <TomisFooter />
              <CartDrawer />
              <SearchModal />
              <BackToTop />
              <WhatsAppChat />
              <NewsletterPopup />
              <MarketingPixels />
            </ToastProvider>
          </CartProvider>
        </MotionProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}
