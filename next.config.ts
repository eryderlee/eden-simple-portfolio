import type { NextConfig } from 'next';

const builtAt = new Date();

const nextConfig: NextConfig = {
  // Lets prerendered dates match on first paint. See src/lib/useCurrentMonth.ts.
  env: {
    NEXT_PUBLIC_BUILD_MONTH: String(builtAt.getFullYear() * 12 + builtAt.getMonth()),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
    ],
  },
  // Strip console.log/info/debug in production but keep console.error/warn
  // so genuine runtime errors are still surfaced.
  compiler: {
    removeConsole: { exclude: ['error', 'warn'] },
  },
};

export default nextConfig;
