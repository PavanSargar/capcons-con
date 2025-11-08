import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact CapCons | Community Management Support',
  description: 'Get in touch with CapCons for community management support. We\'re here to help creators and brands build, manage, and grow their communities.',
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/contact-us`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/contact-us`,
    title: 'Contact CapCons | Community Management Support',
    description: 'Get in touch with CapCons for community management support. We\'re here to help creators and brands build, manage, and grow their communities.',
    siteName: 'CapCons',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        width: 1200,
        height: 630,
        alt: 'Contact CapCons | Community Management Support',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@capcons',
    creator: '@capcons',
    title: 'Contact CapCons | Community Management Support',
    description: 'Get in touch with CapCons for community management support. We\'re here to help creators and brands build, manage, and grow their communities.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`],
  },
  appleWebApp: {
    capable: true,
    title: 'Contact CapCons',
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
