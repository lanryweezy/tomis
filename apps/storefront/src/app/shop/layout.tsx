import { Metadata } from 'next';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Shop All Half-Collar Shirts in Nigeria (13 Colourways)',
  description:
    'Shop all 13 curated colourways of the signature TOMIS mandarin half-collar shirt. 140 GSM combed cotton, tailored in Lagos, ₦28,000 each with free delivery over ₦50,000 across Nigeria.',
  keywords: [
    'shop half collar shirts nigeria',
    'mandarin collar shirts lagos',
    'buy mens shirts online nigeria',
    '140 gsm cotton shirts lagos abuja',
    'tomis shirts collection',
  ],
  alternates: {
    canonical: 'https://tomis.fit/shop',
  },
  openGraph: {
    title: 'Shop All Half-Collar Shirts | TOMIS Nigeria',
    description:
      '13 curated colourways. One unmistakable mandarin half-collar silhouette crafted in Lagos from 140 GSM combed cotton.',
    url: 'https://tomis.fit/shop',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TOMIS Half-Collar Shirt Collection' }],
  },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  const shopJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'TOMIS Half-Collar Shirt Collection',
        url: 'https://tomis.fit/shop',
        description:
          'All 13 curated colourways of the signature TOMIS 140 GSM combed cotton mandarin half-collar shirt crafted in Lagos.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tomis.fit' },
          { '@type': 'ListItem', position: 2, name: 'Shop All Shirts', item: 'https://tomis.fit/shop' },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'TOMIS 13 Signature Half-Collar Colourways',
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `https://tomis.fit/products/${product.slug}`,
          name: `${product.name} in ${product.variants[0]?.color || ''}`,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shopJsonLd) }} />
      {children}
    </>
  );
}
