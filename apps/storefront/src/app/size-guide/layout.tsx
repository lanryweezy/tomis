import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Size Guide & Interactive Fit Finder',
  description:
    'Find your exact TOMIS half-collar shirt fit (S to XXL) with our interactive cm/inch measurement chart and body-type size recommender.',
  alternates: { canonical: 'https://tomis.fit/size-guide' },
  openGraph: {
    title: 'Size Guide | TOMIS',
    description: 'Interactive size finder and garment measurement guide for TOMIS half-collar shirts.',
    url: 'https://tomis.fit/size-guide',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TOMIS Size Guide' }],
  },
};

export default function SizeGuideLayout({ children }: { children: React.ReactNode }) {
  return children;
}
