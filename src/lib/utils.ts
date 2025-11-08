import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Blog, Event } from './api';
import { getBlogDescription } from './helpers';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getImageUrl = (imagePath: string): string => {
  if (imagePath.startsWith('http')) return imagePath;

  const baseUrl = process.env.NEXT_PUBLIC_ASSET_URL || '';

  if (baseUrl) {
    return `${baseUrl}/${imagePath}`;
  }

  // Fallback to public directory
  return `/${imagePath}`;
};

export const getOgImageUrl = (
  imageUrl?: string | null,
  fallbackPath: string = '/apple-icon.png'
): string => {
  // If no image URL provided, use fallback
  if (!imageUrl) {
    return `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}${fallbackPath}`;
  }

  // If already absolute URL, return as is
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }

  // If relative URL, make it absolute
  if (imageUrl.startsWith('/')) {
    return `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}${imageUrl}`;
  }

  // If path without leading slash, add it
  return `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/${imageUrl}`;
};

export const formatDate = (dateString: string): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch (error) {
    return '';
  }
};

export const formatTime = (dateString: string): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch (error) {
    return '';
  }
};

// Filter events to only include future events
export const filterFutureEvents = (events: any[]) => {
  const now = new Date();
  return events.filter((event) => {
    if (!event?.schedule_time) return false;
    const eventDate = new Date(event.schedule_time);
    return eventDate >= now;
  });
};

export const truncateText = (text: string, limit: number): string => {
  if (!text) return '';
  if (text.length <= limit) return text;
  return text.slice(0, limit).trim() + '...';
};

export const getBlogJsonLd = (blog: Blog, slug: string) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog?.title,
    description:
      blog?.seo?.description || `Read "${blog?.title}" - ${blog?.author_name}`,
    image:
      blog?.banner_image ||
      getImageUrl('marketing/blogs/blog-featured-img.png'),
    author: {
      '@type': 'Person',
      name: blog?.author_name,
      description: blog?.author_desc,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Capcons',
      logo: {
        '@type': 'ImageObject',
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
      },
    },
    datePublished: blog?.publication_date,
    dateModified: blog?.last_modified_date || blog?.publication_date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/blogs/${slug}`,
    },
    keywords: blog?.categories?.join(', '),
    articleSection: blog?.categories?.[0] || 'General',
  };
};

export const getBlogListJsonLd = (blogs: Blog[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Capcons Blog',
    description:
      'Discover the latest insights on community building, social commerce, and digital engagement.',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/blogs`,
    publisher: {
      '@type': 'Organization',
      name: 'Capcons',
      logo: {
        '@type': 'ImageObject',
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/apple-icon.png`,
      },
    },
    blogPost: blogs.slice(0, 10).map((blog) => ({
      '@type': 'BlogPosting',
      headline: blog.title,
      description: getBlogDescription(blog),
      image: blog.banner_image,
      author: {
        '@type': 'Person',
        name: blog.author_name,
      },
      datePublished: blog.publication_date,
      url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/blogs/${blog.slug}`,
    })),
  };
};

export const getEventJsonLd = (event: Event, slug: string) => {
  const eventStartDate = new Date(event.schedule_time).toISOString();
  const eventEndDate = event.end_time
    ? new Date(event.end_time).toISOString()
    : eventStartDate;

  const location =
    event.mode === 'online'
      ? {
          '@type': 'VirtualLocation',
          url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events/${slug}`,
        }
      : {
          '@type': 'Place',
          name: event.address?.address || 'TBD',
          address: {
            '@type': 'PostalAddress',
            streetAddress: event.address?.address,
            addressLocality: event.address?.city,
            addressRegion: event.address?.state,
            postalCode: event.address?.pincode,
            addressCountry: event.address?.country,
          },
        };

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.seo?.description || event.description,
    image: event.banner_image,
    startDate: eventStartDate,
    endDate: eventEndDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode:
      event.mode === 'online'
        ? 'https://schema.org/OnlineEventAttendanceMode'
        : 'https://schema.org/OfflineEventAttendanceMode',
    location,
    organizer: {
      '@type': 'Organization',
      name: event.organizer || 'Capcons',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com',
    },
    offers:
      event.price > 0
        ? {
            '@type': 'Offer',
            price: event.offer_price || event.price,
            priceCurrency: event.currency || 'INR',
            availability: 'https://schema.org/InStock',
            url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events/${slug}`,
          }
        : {
            '@type': 'Offer',
            price: '0',
            priceCurrency: event.currency || 'INR',
            availability: 'https://schema.org/InStock',
            url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events/${slug}`,
          },
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/events/${slug}`,
    performer:
      event.speakers?.map((speaker) => ({
        '@type': 'Person',
        name: speaker.name,
        jobTitle: speaker.profession,
        description: speaker.bio,
      })) || [],
  };
};


export const capitalize = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};