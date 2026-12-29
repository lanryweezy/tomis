import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop All Half-Collar Shirts (13 Colourways)',
  description:
    'Shop all 13 curated colourways of the signature TOMIS mandarin half-collar shirt. 140 GSM combed cotton, tailored in Lagos, ₦28,000 each with free delivery over ₦50,000.',
  alternates: {
    canonical: 'https://tomis.fit/shop',
  },
  openGraph: {
    title: 'Shop All Half-Collar Shirts | TOMIS',
    description:
      '13 curated colourways. One unmistakable mandarin half-collar silhouette crafted in Lagos from 140 GSM combed cotton.',
    url: 'https://tomis.fit/shop',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TOMIS Half-Collar Shirt Collection' }],
  },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
