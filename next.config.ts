import type { NextConfig } from "next";
import { API_CONFIG } from './src/lib/api/config';

const nextConfig: NextConfig = {
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  staticPageGenerationTimeout: 300,
  compress: true,
  poweredByHeader: false,

  async rewrites() {
    return [
      {
        source: '/api/capcons/:path*',
        destination: `${API_CONFIG.baseUrl}/:path*`,
      }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.capcons.ai',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'assets.capcons.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/**',
      },
    ],
    domains: ['assets.capcons.ai', 'storage.googleapis.com', 'assets.capcons.com'],
  },
};

export default nextConfig;
