import { NextConfig } from 'next';

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['hebbkx1anhila5yf.public.blob.vercel-storage.com'],
    remotePatterns: [
      // {
      //   protocol: 'https',
      //   hostname: 'source.unsplash.com',
      // },
    ],
  },
} satisfies NextConfig;

export default nextConfig;
