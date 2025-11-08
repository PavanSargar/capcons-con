import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Content Circuit | Exclusive Events for Creators & Brands',
  description: 'Choose from all CapCons\' events and weekly masterclasses designed to inspire and empower community builders.',
  keywords: ['CapCons', 'Creator Economy', 'Community Building', 'Monetization', 'Social Networking', 'Content Creators', 'Brand Communities', 'social events'],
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events`,
    title: 'Content Circuit | Exclusive Events for Creators & Brands',
    description: 'Choose from all CapCons\' events and weekly masterclasses designed to inspire and empower community builders.',
    siteName: 'CapCons',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        width: 1200,
        height: 630,
        alt: 'Content Circuit | Exclusive Events for Creators & Brands',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@capcons',
    creator: '@capcons',
    title: 'Content Circuit | Exclusive Events for Creators & Brands',
    description: 'Choose from all CapCons\' events and weekly masterclasses designed to inspire and empower community builders.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`],
  },
  appleWebApp: {
    capable: true,
    title: 'Content Circuit',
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

interface EventsLayoutProps {
  children: React.ReactNode;
}

const EventsLayout = ({ children }: EventsLayoutProps) => {
  return (
    <main className="">
      {children}
    </main>
  );
};

export default EventsLayout; 