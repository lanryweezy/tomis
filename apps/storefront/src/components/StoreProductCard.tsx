'use client';

import { useState, memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, formatPrice } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/Toast';

interface StoreProductCardProps {
  product: Product;
  priority?: boolean;
}

export const StoreProductCard = memo(function StoreProductCard({ product, priority = false }: StoreProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem, toggleWishlist, isWishlisted } = useCart();
  const { toast } = useToast();

  const variant = product.variants[0];
  const productImage = variant.images.find(i => i.type === 'product') || variant.images[0];
  const modelImage = variant.images.find(i => i.type === 'model');
  const wishlisted = isWishlisted(product.id);
  const isBestSeller = product.tags.includes('best-seller');

  const handleQuickAdd = (e: React.MouseEvent, sizeValue: string) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        variantId: variant.id,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        color: variant.color,
        colorCode: variant.colorCode,
        size: sizeValue,
        price: variant.price,
        quantity: 1,
        image: productImage.src,
      },
      { openDrawer: true }
    );
    toast(`Added ${variant.color} (${sizeValue}) to your bag`, 'success');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    toast(added ? `Saved ${variant.color} to Wishlist` : `Removed ${variant.color} from Wishlist`, 'info');
  };

  return (
    <article
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}
    >
      <div className="product-card-media">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${variant.color} ${product.name}`}
          style={{ position: 'absolute', inset: 0, display: 'block' }}
        >
          <Image
            src={productImage.src}
            alt={productImage.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, 25vw"
            style={{
              objectFit: 'cover',
              opacity: isHovered && modelImage ? 0 : 1,
              transform: isHovered ? 'scale(1.03)' : 'scale(1)',
              transition: 'opacity 0.45s ease, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          {modelImage && (
            <Image
              src={modelImage.src}
              alt={modelImage.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center 20%',
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? 'scale(1.03)' : 'scale(1)',
                transition: 'opacity 0.45s ease, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          )}
        </Link>

        {/* Top badges */}
        {isBestSeller && (
          <span
            style={{
              position: 'absolute',
              top: '0.7rem',
              left: '0.7rem',
              zIndex: 3,
              padding: '0.28rem 0.6rem',
              backgroundColor: 'rgba(11, 31, 94, 0.92)',
              color: '#FFFFFF',
              fontSize: '0.6rem',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              pointerEvents: 'none',
            }}
          >
            BEST SELLER
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${variant.color} from wishlist` : `Save ${variant.color} to wishlist`}
          aria-pressed={wishlisted}
          style={{
            position: 'absolute',
            top: '0.65rem',
            right: '0.65rem',
            zIndex: 4,
            width: '2.1rem',
            height: '2.1rem',
            borderRadius: '50%',
            border: '1px solid rgba(17,18,22,0.08)',
            backgroundColor: 'rgba(255,255,255,0.9)',
            color: wishlisted ? '#C81E1E' : '#111216',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, background-color 0.2s ease',
          }}
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={wishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.9"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Hover Quick-Add Size Bar */}
        <div className="product-card-quick-add">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Quick Add
            </span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Select size</span>
          </div>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            {product.sizes.map(size => (
              <button
                key={size.value}
                type="button"
                disabled={!size.inStock}
                onClick={e => handleQuickAdd(e, size.value)}
                aria-label={`Quick add ${variant.color} size ${size.label}`}
                className="quick-size-btn"
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <Link
        href={`/products/${product.slug}`}
        style={{ textDecoration: 'none', color: 'inherit', paddingTop: '0.85rem', display: 'block' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span
              style={{
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                backgroundColor: variant.colorCode,
                border: '1px solid var(--border-strong)',
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 500 }}>
              {variant.color}
            </span>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>★ {product.rating.toFixed(1)}</span>
        </div>

        <h3 style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.28rem', lineHeight: 1.3 }}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '0.3rem' }}>
          <span style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-primary)' }}>{formatPrice(variant.price)}</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{product.collection}</span>
        </div>
      </Link>
    </article>
  );
});
