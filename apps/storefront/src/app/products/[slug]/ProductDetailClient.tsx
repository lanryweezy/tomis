'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product, products, formatPrice } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/Toast';
import { StoreProductCard } from '@/components/StoreProductCard';
import { trackViewItem, trackAddToCart } from '@/lib/analytics';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

const sizeMeasurements = [
  { size: 'S', chestCm: '96–101', chestIn: '38–40"', shoulderCm: '44', lengthCm: '71' },
  { size: 'M', chestCm: '102–107', chestIn: '40–42"', shoulderCm: '46', lengthCm: '73' },
  { size: 'L', chestCm: '108–113', chestIn: '42.5–44.5"', shoulderCm: '48', lengthCm: '75' },
  { size: 'XL', chestCm: '114–120', chestIn: '45–47"', shoulderCm: '50', lengthCm: '77' },
  { size: 'XXL', chestCm: '121–128', chestIn: '47.5–50.5"', shoulderCm: '52', lengthCm: '79' },
];

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem, toggleWishlist, isWishlisted } = useCart();
  const { toast } = useToast();

  const variant = product.variants[0];
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');

  const wishlisted = isWishlisted(product.id);
  const images = variant.images;

  useEffect(() => {
    trackViewItem({
      id: variant.sku || product.id,
      name: product.name,
      color: variant.color,
      price: variant.price,
    });
  }, [product.id, product.name, variant.color, variant.price, variant.sku]);

  useEffect(() => {
    if (!isLightboxOpen && !isSizeGuideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
        setIsSizeGuideOpen(false);
      }
      if (isLightboxOpen && e.key === 'ArrowRight') {
        setActiveImage(prev => (prev + 1) % images.length);
      }
      if (isLightboxOpen && e.key === 'ArrowLeft') {
        setActiveImage(prev => (prev - 1 + images.length) % images.length);
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen, isSizeGuideOpen, images.length]);

  const handleAddToBag = (openDrawer = true) => {
    if (!selectedSize) {
      setSizeError(true);
      toast('Please select a size first', 'error');
      document.getElementById('product-size-group')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    setSizeError(false);
    addItem(
      {
        variantId: variant.id,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        color: variant.color,
        colorCode: variant.colorCode,
        size: selectedSize,
        price: variant.price,
        quantity,
        image: images[0]?.src || '',
      },
      { openDrawer }
    );
    trackAddToCart({
      id: variant.sku || product.id,
      name: product.name,
      color: variant.color,
      size: selectedSize,
      price: variant.price,
      quantity,
    });
    toast(`Added ${quantity}× ${variant.color} (Size ${selectedSize}) to bag`, 'success');
    return true;
  };

  const handleBuyNow = () => {
    if (handleAddToBag(false)) {
      router.push('/checkout');
    }
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    toast(added ? `Saved ${variant.color} to your Wishlist` : `Removed ${variant.color} from Wishlist`, 'info');
  };

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: `${product.name} · ${variant.color}`,
        description: product.shortDescription,
        color: variant.color,
        material: '100% 140 GSM Combed Cotton',
        brand: { '@type': 'Brand', name: 'TOMIS' },
        sku: variant.sku,
        image: images.map(i => `https://tomis.fit${i.src}`),
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        },
        offers: {
          '@type': 'Offer',
          price: variant.price,
          priceCurrency: 'NGN',
          availability: variant.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: `https://tomis.fit/products/${product.slug}`,
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@type': 'Organization', name: 'TOMIS' },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'NG' },
            shippingRate: { '@type': 'MonetaryAmount', value: 1500, currency: 'NGN' },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
              transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 5, unitCode: 'DAY' },
            },
          },
          hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'NG',
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: 14,
            returnMethod: 'https://schema.org/ReturnByMail',
            returnFees: 'https://schema.org/FreeReturn',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tomis.fit' },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: 'https://tomis.fit/shop' },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${product.name} · ${variant.color}`,
            item: `https://tomis.fit/products/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" style={{ padding: '1rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link href="/shop" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Shop</Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{product.name} · {variant.color}</span>
        </div>
      </nav>

      {/* Main Product Section */}
      <section style={{ padding: 'clamp(1.75rem, 4vw, 3.25rem) 0 4.5rem' }}>
        <div className="container">
          <div className="pdp-grid">
            {/* Left: Sticky Media Gallery */}
            <div className="pdp-sticky-media" style={{ position: 'sticky', top: '5.5rem' }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '3 / 4',
                  backgroundColor: 'var(--bg-elevated)',
                  overflow: 'hidden',
                  cursor: 'zoom-in',
                }}
                onClick={() => setIsLightboxOpen(true)}
                role="button"
                tabIndex={0}
                aria-label="Open full-screen product image zoom"
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsLightboxOpen(true); } }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${variant.id}-${activeImage}`}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.28 }}
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <Image
                      src={images[activeImage]?.src || images[0].src}
                      alt={images[activeImage]?.alt || `${variant.color} ${product.name}`}
                      fill
                      priority={activeImage === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      style={{ objectFit: 'cover', objectPosition: activeImage === 0 ? 'center' : 'center 20%' }}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Zoom hint pill */}
                <span
                  style={{
                    position: 'absolute',
                    bottom: '0.85rem',
                    right: '0.85rem',
                    padding: '0.35rem 0.7rem',
                    backgroundColor: 'rgba(16,17,20,0.72)',
                    color: '#FFFFFF',
                    fontSize: '0.68rem',
                    letterSpacing: '0.08em',
                    pointerEvents: 'none',
                  }}
                >
                  Tap to Zoom
                </span>

                {/* Prev / Next Gallery Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={e => { e.stopPropagation(); setActiveImage(prev => (prev - 1 + images.length) % images.length); }}
                      aria-label="Previous image"
                      style={{
                        position: 'absolute',
                        left: '0.75rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '2.4rem',
                        height: '2.4rem',
                        borderRadius: '50%',
                        border: '1px solid rgba(17,18,22,0.1)',
                        backgroundColor: 'rgba(255,255,255,0.88)',
                        color: '#111216',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={e => { e.stopPropagation(); setActiveImage(prev => (prev + 1) % images.length); }}
                      aria-label="Next image"
                      style={{
                        position: 'absolute',
                        right: '0.75rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '2.4rem',
                        height: '2.4rem',
                        borderRadius: '50%',
                        border: '1px solid rgba(17,18,22,0.1)',
                        backgroundColor: 'rgba(255,255,255,0.88)',
                        color: '#111216',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div style={{ display: 'flex', gap: '0.65rem', marginTop: '0.85rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`View photo ${index + 1}: ${image.type}`}
                      aria-pressed={activeImage === index}
                      style={{
                        width: '4.75rem',
                        height: '6rem',
                        position: 'relative',
                        border: activeImage === index ? '2px solid var(--text-primary)' : '1px solid var(--border-strong)',
                        padding: 0,
                        cursor: 'pointer',
                        backgroundColor: 'var(--bg-elevated)',
                        flexShrink: 0,
                        overflow: 'hidden',
                        opacity: activeImage === index ? 1 : 0.7,
                        transition: 'opacity 0.2s, border-color 0.2s',
                      }}
                    >
                      <Image src={image.src} alt={image.alt} fill sizes="5rem" style={{ objectFit: 'cover', objectPosition: index === 0 ? 'center' : 'center 20%' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Purchase Panel */}
            <div id="purchase-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.55rem' }}>
                  <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                    {product.collection} Edit · <span style={{ whiteSpace: 'nowrap' }}>{product.fabricWeight}</span>
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    ★ {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>

                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4.5vw, 3.25rem)', lineHeight: 1.02, color: 'var(--text-primary)' }}>
                  {product.name}
                </h1>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginTop: '0.35rem', fontWeight: 500 }}>
                  {variant.color}
                </p>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginTop: '0.9rem' }}>
                  <p style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                    {formatPrice(variant.price)}
                  </p>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-success)', fontWeight: 600 }}>
                    ● In stock ({variant.stockLevel} ready to ship)
                  </span>
                </div>

                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: '0.85rem', fontSize: '0.94rem' }}>
                  {product.longDescription}
                </p>
              </div>

              {/* ALL 13 Signature Colour Switcher */}
              <div role="group" aria-labelledby="product-colour-label" style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span id="product-colour-label" style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                    Colour: <strong style={{ color: 'var(--text-primary)' }}>{variant.color}</strong>
                  </span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {products.length} signature colours
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  {products.map(p => {
                    const v = p.variants[0];
                    const isCurrent = p.id === product.id;
                    return (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        title={v.color}
                        aria-label={`Switch colour to ${v.color}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        style={{
                          width: '2.5rem',
                          height: '2.5rem',
                          borderRadius: '50%',
                          padding: '3px',
                          border: isCurrent ? '2px solid var(--text-primary)' : '1px solid var(--border-strong)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'transform 0.2s ease',
                          transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                        }}
                      >
                        <span
                          style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            backgroundColor: v.colorCode,
                            border: '1px solid rgba(0,0,0,0.1)',
                          }}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div id="product-size-group" role="group" aria-labelledby="product-size-label">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div>
                    <span id="product-size-label" style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                      Select Size
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginLeft: '0.6rem' }}>
                      94% say True to Size
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      textDecoration: 'underline',
                      cursor: 'pointer',
                    }}
                  >
                    Size Guide
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '0.55rem' }}>
                  {product.sizes.map(size => {
                    const active = selectedSize === size.value;
                    return (
                      <button
                        key={size.value}
                        type="button"
                        disabled={!size.inStock}
                        title={!size.inStock ? 'Out of stock' : `Select size ${size.label}`}
                        aria-pressed={active}
                        onClick={() => { setSelectedSize(size.value); setSizeError(false); }}
                        style={{
                          height: '3rem',
                          border: active
                            ? '2px solid var(--text-primary)'
                            : sizeError
                              ? '1px solid var(--color-error)'
                              : '1px solid var(--border-strong)',
                          backgroundColor: active ? 'var(--text-primary)' : 'var(--bg-card)',
                          color: active ? 'var(--bg)' : 'var(--text-primary)',
                          fontSize: '0.86rem',
                          fontWeight: 600,
                          cursor: size.inStock ? 'pointer' : 'not-allowed',
                          opacity: size.inStock ? 1 : 0.35,
                          textDecoration: size.inStock ? 'none' : 'line-through',
                          transition: 'all 0.18s ease',
                        }}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>
                {sizeError && (
                  <p role="alert" style={{ color: 'var(--color-error)', fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 500 }}>
                    Choose a size above before adding to your bag.
                  </p>
                )}
              </div>

              {/* Selection Summary (fixed center alignment) + Quantity */}
              <div className="selection-summary" aria-live="polite">
                <div>
                  <span style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>
                    Your Selection
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                    {variant.color} · {selectedSize ? `Size ${selectedSize}` : 'Choose a size'}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Qty</span>
                  <div role="group" aria-label="Quantity" style={{ display: 'flex', border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-card)' }}>
                    <button
                      type="button"
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      style={{ width: '2.1rem', height: '2.1rem', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1rem' }}
                    >
                      −
                    </button>
                    <span style={{ minWidth: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.86rem', fontWeight: 600 }}>
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(q => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      style={{ width: '2.1rem', height: '2.1rem', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1rem' }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="pdp-actions" style={{ display: 'flex', gap: '0.75rem' }}>
                  <button
                    type="button"
                    onClick={() => handleAddToBag(true)}
                    className="btn-accent"
                    style={{ flex: 1.4, minHeight: '3.4rem' }}
                  >
                    ADD TO BAG · {formatPrice(variant.price * quantity)}
                  </button>
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="btn-primary"
                    style={{ flex: 0.75, minHeight: '3.4rem' }}
                  >
                    BUY NOW
                  </button>
                  <button
                    type="button"
                    onClick={handleWishlist}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    aria-pressed={wishlisted}
                    style={{
                      width: '3.4rem',
                      minHeight: '3.4rem',
                      flexShrink: 0,
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-card)',
                      color: wishlisted ? '#C81E1E' : 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  Pair any 2 shirts (₦56,000) to unlock <strong>Free Lagos Delivery</strong> + use <strong>TOMIS10</strong> for 10% off.
                </p>
              </div>

              {/* Clean Single Reassurance Panel */}
              <div className="purchase-reassurance" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '0.84rem' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>✓</span>
                  <span><strong>Lagos Delivery:</strong> 1–2 working days (free over ₦50,000)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '0.84rem' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>✓</span>
                  <span><strong>Nationwide Delivery:</strong> 2–5 working days across all 36 states + FCT</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '0.84rem' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>✓</span>
                  <span><strong>14-Day Free Exchanges:</strong> Hassle-free size or colour swaps</span>
                </div>
              </div>

              {/* Accessible Custom Accordions */}
              <div style={{ borderTop: '1px solid var(--border)' }}>
                {[
                  {
                    id: 'details',
                    title: 'Fabric & Tailoring Details',
                    content: (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Fabric:</strong> {product.material}</div>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Weight:</strong> {product.fabricWeight}</div>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Fit:</strong> {product.fitDescription}</div>
                        <div><strong style={{ color: 'var(--text-primary)' }}>Origin:</strong> {product.countryOfManufacture}</div>
                      </div>
                    ),
                  },
                  {
                    id: 'care',
                    title: 'Care Instructions',
                    content: (
                      <ul style={{ paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {product.careInstructions.map(item => <li key={item}>{item}</li>)}
                      </ul>
                    ),
                  },
                  {
                    id: 'shipping',
                    title: 'Shipping & Free Returns',
                    content: (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        <p>{product.shippingInfo}</p>
                        <p>{product.returnPolicy}</p>
                      </div>
                    ),
                  },
                ].map(section => {
                  const isOpen = openAccordion === section.id;
                  return (
                    <div key={section.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenAccordion(isOpen ? null : section.id)}
                        style={{
                          width: '100%',
                          padding: '1rem 0',
                          background: 'none',
                          border: 'none',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          color: 'var(--text-primary)',
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span>{section.title}</span>
                        <span style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen && <div style={{ paddingBottom: '1rem' }}>{section.content}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Style Notes */}
      <section style={{ padding: '3.25rem 0', backgroundColor: 'var(--bg-elevated)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
          <span className="section-eyebrow">Styling Notes</span>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.2rem, 2.4vw, 1.55rem)', fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.55 }}>
            Wear the {variant.color} Half-Collar tucked into pleated charcoal or sand trousers for workday poise, or untucked with two rolled cuffs for effortless weekend dining.
          </p>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-spacing">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.25rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="section-eyebrow">Pair With</span>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}>YOU MAY ALSO LIKE</h2>
              </div>
              <Link href="/shop" className="btn-text">SHOP ALL {products.length} COLOURS →</Link>
            </div>
            <div className="related-grid">
              {relatedProducts.slice(0, 3).map(p => (
                <StoreProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Buy Bar */}
      <div className="mobile-buy-bar" aria-label="Quick purchase">
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {variant.color} · {formatPrice(variant.price)}
          </p>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
            {selectedSize ? `Size ${selectedSize} selected` : 'Tap to choose size'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (selectedSize) handleAddToBag(true);
            else document.getElementById('product-size-group')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }}
          className="btn-accent mobile-buy-button"
        >
          {selectedSize ? 'ADD TO BAG →' : 'CHOOSE SIZE'}
        </button>
      </div>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Product photo zoom"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2200,
              backgroundColor: 'rgba(10, 12, 16, 0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close zoom view"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: '2.75rem',
                height: '2.75rem',
                border: '1px solid rgba(255,255,255,0.28)',
                background: 'rgba(0,0,0,0.5)',
                color: '#FFFFFF',
                fontSize: '1.2rem',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
            <div
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', width: 'min(90vw, 680px)', aspectRatio: '3 / 4', maxHeight: '86vh' }}
            >
              <Image
                src={images[activeImage]?.src || images[0].src}
                alt={images[activeImage]?.alt || product.name}
                fill
                sizes="90vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 2100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
          >
            <div
              onClick={() => setIsSizeGuideOpen(false)}
              style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(10,12,16,0.55)', backdropFilter: 'blur(4px)' }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="size-guide-modal-title"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '580px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                padding: 'clamp(1.5rem, 4vw, 2.25rem)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.28)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <span className="section-eyebrow" style={{ marginBottom: '0.2rem' }}>Relaxed Tailored Fit</span>
                  <h2 id="size-guide-modal-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                    Tomis Size Guide
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  style={{ width: '2.25rem', height: '2.25rem', border: '1px solid var(--border-strong)', background: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Our Half-Collar Shirt fits true to size with clean room through the shoulders and chest. Between sizes? Choose your usual size for a sharper line or size up for a relaxed drape.
              </p>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '0.65rem 0.5rem' }}>Size</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>Chest (cm)</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>Chest (in)</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>Shoulder (cm)</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizeMeasurements.map(row => (
                      <tr key={row.size} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.65rem 0.5rem', fontWeight: 700 }}>{row.size}</td>
                        <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-secondary)' }}>{row.chestCm}</td>
                        <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-secondary)' }}>{row.chestIn}</td>
                        <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-secondary)' }}>{row.shoulderCm}</td>
                        <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-secondary)' }}>{row.lengthCm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
