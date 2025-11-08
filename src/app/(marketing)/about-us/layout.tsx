import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About CapCons | Empowering Creators & Brands',
  description: 'CapCons empowers creators & brands to build, manage, and monetize branded communities, fostering engagement and growth.',
  keywords: ['CapCons', 'Creator Economy', 'Community Building', 'Monetization', 'Social Networking', 'Content Creators', 'Brand Communities'],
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/about-us`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/about-us`,
    title: 'About CapCons | Empowering Creators & Brands',
    description: 'CapCons empowers creators & brands to build, manage, and monetize branded communities, fostering engagement and growth.',
    siteName: 'CapCons',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        width: 1200,
        height: 630,
        alt: 'About CapCons | Empowering Creators & Brands',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@capcons',
    creator: '@capcons',
    title: 'About CapCons | Empowering Creators & Brands',
    description: 'CapCons empowers creators & brands to build, manage, and monetize branded communities, fostering engagement and growth.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`],
  },
  appleWebApp: {
    capable: true,
    title: 'About CapCons',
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
