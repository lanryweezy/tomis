import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'New In | Latest Half-Collar Colourways',
  description:
    'Discover the newest colourways in the TOMIS signature half-collar collection. Tailored in Lagos from breathable 140 GSM combed cotton.',
  alternates: { canonical: 'https://tomis.fit/new-in' },
  openGraph: {
    title: 'New In | TOMIS',
    description: 'Latest seasonal colourways of the signature TOMIS half-collar shirt.',
    url: 'https://tomis.fit/new-in',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TOMIS New In' }],
  },
};

export default function NewInLayout({ children }: { children: React.ReactNode }) {
  return children;
}
