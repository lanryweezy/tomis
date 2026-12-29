import Link from 'next/link';
import { products, getProductBySlug, getRelatedProducts } from '@/data/products';
import ProductDetailClient from './ProductDetailClient';

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>404 · Not Found</span>
          <h1 className="font-display" style={{ fontSize: '2.5rem' }}>Shirt Not Found</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '380px' }}>
            That colourway could not be located. Browse all {products.length} signature half-collar shirts below.
          </p>
          <Link href="/shop" className="btn-primary">BACK TO SHOP →</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id);
  return <ProductDetailClient key={product.id} product={product} relatedProducts={relatedProducts} />;
}
