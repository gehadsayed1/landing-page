import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  images: {
    loader: 'custom',
    loaderFile: './lib/unsplash-loader.ts',
  },
};

export default createNextIntlPlugin()(nextConfig);
