import { NextResponse } from 'next/server';
import { products } from '@/data/products';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tomis.fit';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const itemsXml = products
    .flatMap(product => {
      const variant = product.variants[0];
      if (!variant) return [];
      const primaryImg = variant.images[0]?.src ? `${SITE_URL}${variant.images[0].src}` : `${SITE_URL}/og-image.jpg`;
      const additionalImgs = variant.images
        .slice(1, 5)
        .map(img => `      <g:additional_image_link>${escapeXml(`${SITE_URL}${img.src}`)}</g:additional_image_link>`)
        .join('\n');

      return product.sizes.map(size => {
        const skuId = `${variant.sku}-${size.value}`;
        const title = `TOMIS ${product.name} in ${variant.color} (Size ${size.label}) - 140 GSM Cotton`;
        const desc = `${product.shortDescription} Tailored in Lagos, Nigeria from breathable 140 GSM combed cotton. Free standard delivery across Nigeria on orders over ₦50,000.`;
        const productUrl = `${SITE_URL}/products/${product.slug}`;
        const inStock = variant.inStock && size.inStock ? 'in_stock' : 'out_of_stock';
        const priceValue = `${(variant.salePrice || variant.price).toFixed(2)} NGN`;

        return `    <item>
      <g:id>${escapeXml(skuId)}</g:id>
      <g:item_group_id>${escapeXml(product.id)}</g:item_group_id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(desc)}</g:description>
      <g:link>${escapeXml(productUrl)}</g:link>
      <g:image_link>${escapeXml(primaryImg)}</g:image_link>
${additionalImgs ? `${additionalImgs}\n` : ''}      <g:availability>${inStock}</g:availability>
      <g:price>${priceValue}</g:price>
      <g:brand>TOMIS</g:brand>
      <g:condition>new</g:condition>
      <g:color>${escapeXml(variant.color)}</g:color>
      <g:size>${escapeXml(size.label)}</g:size>
      <g:gender>male</g:gender>
      <g:age_group>adult</g:age_group>
      <g:material>100% 140 GSM Combed Cotton</g:material>
      <g:google_product_category>${escapeXml('Apparel & Accessories > Clothing > Shirts & Tops')}</g:google_product_category>
      <g:product_type>${escapeXml(`Menswear > Shirts > Mandarin Half-Collar Shirts > ${product.collection}`)}</g:product_type>
      <g:shipping>
        <g:country>NG</g:country>
        <g:service>Lagos Standard</g:service>
        <g:price>1500.00 NGN</g:price>
      </g:shipping>
      <g:shipping>
        <g:country>NG</g:country>
        <g:service>Nationwide Standard</g:service>
        <g:price>2500.00 NGN</g:price>
      </g:shipping>
    </item>`;
      });
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>TOMIS | The Signature Half-Collar Shirt (Nigeria)</title>
    <link>${SITE_URL}</link>
    <description>Official Google Merchant Center, Meta Commerce, and TikTok Shop product feed for TOMIS Nigeria.</description>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
