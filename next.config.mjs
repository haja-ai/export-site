/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image optimization — auto-convert to WebP, set widths, serve from _next/image
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Enable compression
  compress: true,

  // Security & SEO headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400',
          },
        ],
      },
    ];
  },

  // Retired news slugs that still sit in the Google index. 301 the equity to
  // the closest live article instead of serving a 404.
  async redirects() {
    return [
      {
        source: '/products/miniredone-iii-black',
        destination: '/products/miniredone-iii',
        permanent: true,
      },
      {
        source: '/news/electric-wheelchair-export-shipping-logistics-b2b-guide',
        destination: '/news/shipping-importing-electric-wheelchairs-b2b',
        permanent: true,
      },
      {
        source: '/news/folding-electric-wheelchair-b2b-logistics',
        destination: '/news/shipping-importing-electric-wheelchairs-b2b',
        permanent: true,
      },
      {
        source: '/news/electric-wheelchair-frame-materials-comparison-b2b',
        destination: '/news/magnesium-alloy-wheelchair-frames-advantage',
        permanent: true,
      },
      {
        source: '/news/electric-wheelchair-consumer-financing-installment-plans-b2b',
        destination: '/news/electric-wheelchair-payment-risk-escrow-chargebacks-framework-agreements',
        permanent: true,
      },
    ];
  },

  // Generate proper ETags for caching
  generateEtags: true,

  // Exclude large dependencies from the bundle if not needed
  // serverExternalPackages: [],
};

export default nextConfig;
