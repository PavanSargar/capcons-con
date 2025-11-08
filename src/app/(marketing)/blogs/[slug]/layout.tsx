import React from 'react'
import { Metadata } from 'next'

import { blogApi } from '@/lib/api'
import { getOgImageUrl } from '@/lib/utils'

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const { data: blog } = await blogApi.getBlogBySlug(slug);
    
    if (!blog) {
      return {
        title: 'Blog Not Found',
        description: 'The requested blog post could not be found.',
      };
    }

    const canonicalUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://capcons.com'}/blogs/${slug}`;

    return {
      title: blog.seo?.title || blog.title,
      description: blog.seo?.description || `Read "${blog.title}" - ${blog.author_name}`,
      keywords: blog.seo?.keywords || [],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: blog.seo?.title || blog.title,
        description: blog.seo?.description || `Read "${blog.title}" - ${blog.author_name}`,
        url: canonicalUrl,
        siteName: 'CapCons',
        images: [
          {
            url: getOgImageUrl(blog.seo?.imageURL || blog.banner_image),
            width: 1200,
            height: 630,
            alt: blog.title,
          },
        ],
        type: 'article',
        publishedTime: blog.publication_date,
        authors: [blog.author_name],
      },
      twitter: {
        card: 'summary_large_image',
        title: blog.seo?.title || blog.title,
        description: blog.seo?.description || `Read "${blog.title}" - ${blog.author_name}`,
        images: [getOgImageUrl(blog.seo?.imageURL || blog.banner_image)],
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
    console.error('Error generating metadata for blog:', error);
    return {
      title: 'Blog',
      description: 'CapCons Blog',
    };
  }
}

const Layout = async ({ children, params }: LayoutProps) => {
  return (
    <main className='bg-white w-full min-[1920px]:w-[1920px] min-[1920px]:mx-auto'>
        {children}
    </main>
  )
}

export default Layout