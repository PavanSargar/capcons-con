import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CapCons Blog | Insights on Community & Creator Growth',
  description: 'Explore the CapCons Blog for tips, trends, and insights on community management, creator monetization, and brand growth.',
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/blogs`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/blogs`,
    title: 'CapCons Blog | Insights on Community & Creator Growth',
    description: 'Explore the CapCons Blog for tips, trends, and insights on community management, creator monetization, and brand growth.',
    siteName: 'CapCons',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
        width: 1200,
        height: 630,
        alt: 'CapCons Blog | Insights on Community & Creator Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@capcons',
    creator: '@capcons',
    title: 'CapCons Blog | Insights on Community & Creator Growth',
    description: 'Explore the CapCons Blog for tips, trends, and insights on community management, creator monetization, and brand growth.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`],
  },
  appleWebApp: {
    capable: true,
    title: 'CapCons Blog',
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

interface BlogsLayoutProps {
  children: React.ReactNode;
}

const BlogsLayout = ({ children }: BlogsLayoutProps) => {
  return (
    <main className="w-full min-[1920px]:w-[1920px] min-[1920px]:mx-auto">
      {children}
    </main>
  );
};

export default BlogsLayout;
