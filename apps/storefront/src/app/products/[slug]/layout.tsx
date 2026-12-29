import { Metadata } from 'next';
import { getProductBySlug, formatPrice } from '@/data/products';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  const variant = product.variants[0];
  const colorLabel = variant?.color || '';
  const priceLabel = formatPrice(variant?.price || 28000);
  const fullTitle = colorLabel ? `${product.name} in ${colorLabel}` : product.name;
  const richDescription = `${product.shortDescription} Crafted in Lagos from 140 GSM combed cotton. ${priceLabel}. Free standard delivery over ₦50,000.`;

  const images =
    variant?.images.map(img => ({
      url: `https://tomis.fit${img.src}`,
      width: 1200,
      height: 1500,
      alt: `${fullTitle} | TOMIS`,
    })) || [{ url: 'https://tomis.fit/og-image.jpg', width: 1200, height: 630, alt: fullTitle }];

  return {
    title: `${fullTitle} (${priceLabel})`,
    description: richDescription,
    keywords: [
      `tomis ${colorLabel.toLowerCase()} shirt`,
      `${colorLabel.toLowerCase()} mandarin collar shirt nigeria`,
      'half collar shirt lagos',
      '140 gsm cotton shirt',
      'nigerian menswear',
    ],
    alternates: {
      canonical: `https://tomis.fit/products/${product.slug}`,
    },
    openGraph: {
      type: 'website',
      title: `${fullTitle} · ${priceLabel} | TOMIS`,
      description: richDescription,
      url: `https://tomis.fit/products/${product.slug}`,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${fullTitle} · ${priceLabel} | TOMIS`,
      description: richDescription,
      images: images.map(i => i.url),
    },
  };
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return children;
}
