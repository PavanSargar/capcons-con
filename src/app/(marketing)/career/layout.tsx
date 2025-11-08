import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers at CapCons | Join Us in Empowering Creators',
  description: 'Explore careers at CapCons! Join our mission to help creators and brands build, manage, and monetize thriving communities.',
  keywords: ['CapCons', 'Creator Economy', 'Community Building', 'Monetization', 'Social Networking', 'Content Creators', 'Brand Communities'],
  authors: [{ name: 'CapCons Inc.' }],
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/career`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/career`,
    title: 'Careers at CapCons | Join Us in Empowering Creators',
    description: 'Explore careers at CapCons! Join our mission to help creators and brands build, manage, and monetize thriving communities.',
    siteName: 'CapCons',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        width: 1200,
        height: 630,
        alt: 'Careers at CapCons | Join Us in Empowering Creators',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@capcons',
    creator: '@capcons',
    title: 'Careers at CapCons | Join Us in Empowering Creators',
    description: 'Explore careers at CapCons! Join our mission to help creators and brands build, manage, and monetize thriving communities.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`],
  },
  appleWebApp: {
    capable: true,
    title: 'Careers at CapCons',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`, sizes: '180x180', type: 'image/png' },
    ],
  },
};

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return <main>{children}</main>;
};

export default Layout;
