import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'TOMIS | The Signature Half-Collar Shirt',
    short_name: 'TOMIS',
    description:
      'Signature mandarin half-collar shirts in 13 curated colourways. Crafted in Lagos from 140 GSM combed cotton.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF9F6',
    theme_color: '#0B1633',
    orientation: 'portrait-primary',
    categories: ['shopping', 'lifestyle', 'fashion'],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
