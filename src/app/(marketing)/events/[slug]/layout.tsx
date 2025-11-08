import React from 'react';
import { Metadata } from 'next';

import { eventApi } from '@/lib/api/handlers/marketing/events';
import { getOgImageUrl } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const { event } = await eventApi.getEventById(slug);
    
    if (!event) {
      return {
        title: 'Event Not Found',
        description: 'The requested event could not be found.',
      };
    }

    const canonicalUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events/${slug}`;
    const eventDate = new Date(event.schedule_time).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    return {
      title: event.seo?.title || `${event.title} - ${eventDate}`,
      description: event.seo?.description || `Join us for ${event.title} on ${eventDate}. ${event.description}`,
      keywords: event.seo?.keywords || [event.event_type, event.mode, 'event', 'capcons'],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: event.seo?.title || `${event.title} - ${eventDate}`,
        description: event.seo?.description || `Join us for ${event.title} on ${eventDate}. ${event.description}`,
        url: canonicalUrl,
        siteName: 'CapCons',
        images: [
          {
            url: getOgImageUrl(event.seo?.imageURL || event.banner_image),
            width: 1200,
            height: 630,
            alt: event.title,
          },
        ],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: event.seo?.title || `${event.title} - ${eventDate}`,
        description: event.seo?.description || `Join us for ${event.title} on ${eventDate}. ${event.description}`,
        images: [getOgImageUrl(event.seo?.imageURL || event.banner_image)],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    };
  } catch (error) {
    console.error('Error generating metadata for event:', error);
    return {
      title: 'Event',
      description: 'CapCons Event',
    };
  }
}

const Layout = async ({ children, params }: LayoutProps) => {
  return (
    <main className="bg-white w-full min-[1920px]:w-[1920px] min-[1920px]:mx-auto">
      {children}
    </main>
  );
};

export default Layout;