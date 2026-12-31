import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.openai.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/shirts', destination: '/shop', permanent: true },
      { source: '/men', destination: '/shop', permanent: true },
      { source: '/lagos', destination: '/nigeria/lagos', permanent: true },
      { source: '/abuja', destination: '/nigeria/abuja', permanent: true },
      { source: '/port-harcourt', destination: '/nigeria/port-harcourt', permanent: true },
      { source: '/lekki', destination: '/nigeria/lekki', permanent: true },
      { source: '/mandarin-collar', destination: '/style/mandarin-collar-shirts-nigeria', permanent: true },
    ];
  },
};

export default nextConfig;
