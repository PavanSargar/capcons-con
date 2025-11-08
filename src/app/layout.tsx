import { montserrat, mulish, raleway } from '@/assets/fonts';
import { GoogleTagManager } from '@next/third-parties/google';

import type { Metadata } from 'next';

import ConditionalLayout from '@/components/layout/conditional-layout';

import ReactQueryProvider from '@/lib/api/react-query-provider';
import { AuthProvider } from '@/lib/auth-context';
import { GTM_CONFIG } from '@/lib/config/gtm';

import './globals.css';

export const metadata: Metadata = {
  title: 'CapCons | Empowering Creators and Communities',
  description:
    'CapCons empowers creators and brands to build, manage, and monetize their own branded communities. Grow engagement, foster connections, and unlock new revenue streams with ease.',
  keywords: [
    'CapCons',
    'Creator Economy',
    'Community Building',
    'Monetization',
    'Social Network',
    'Content Creators',
    'Brand Communities',
  ],
  authors: [{ name: 'CapCons Analytics Private Limited' }],
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com',
  },
  openGraph: {
    type: 'website',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com',
    title: 'CapCons - Empowering Creators and Communities',
    description:
      'CapCons empowers creators and brands to build, manage, and monetize their own branded communities. Grow engagement, foster connections, and unlock new revenue streams with ease.',
    siteName: 'CapCons',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        width: 1200,
        height: 630,
        alt: 'CapCons - Empowering Creators and Communities',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@capcons',
    creator: '@capcons',
    title: 'CapCons - Empowering Creators and Communities',
    description:
      'CapCons empowers creators and brands to build, manage, and monetize their own branded communities. Grow engagement, foster connections, and unlock new revenue streams with ease.',
    images: [
      `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
    ],
  },
  appleWebApp: {
    capable: true,
    title: 'CapCons',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/icon.png`,
        sizes: '192x192',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${raleway.variable} ${montserrat.variable} ${mulish.variable} overflow-x-hidden antialiased`}
      >
        <ReactQueryProvider>
          <AuthProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
            {/* <AuthDebugPanel /> */}
            {GTM_CONFIG.ENABLED && (
              <GoogleTagManager gtmId={GTM_CONFIG.GTM_ID} />
            )}
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
