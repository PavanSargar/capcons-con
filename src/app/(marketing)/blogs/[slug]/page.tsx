import React from 'react';

import dynamic from 'next/dynamic';
import Image from 'next/image';

import CtaBannerHero from '@/components/cta-banner-hero';

import { blogApi } from '@/lib/api';
import { getBlogJsonLd } from '@/lib/utils';
import { notFound } from 'next/navigation';

const AuthorCard = dynamic(() => import('./components/author-card'));
const BlogHeader = dynamic(() => import('./components/blog-header'));
const LatestPosts = dynamic(() => import('./components/latest-posts'));
const MainContent = dynamic(() => import('./components/main-content'));
const YouMayAlsoLike = dynamic(() => import('./components/you-may-also-like'));

interface BlogDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

const BlogDetail = async ({ params }: BlogDetailProps) => {
  const { slug } = await params;
  const { data: blog } = await blogApi.getBlogBySlug(slug);

  if (!blog) {
    return notFound();
  }

  const authorDetails = {
    name: blog?.author_name || 'Varun Chandra',
    description: blog?.author_desc || 'Entrepreneur and product strategist.',
  };

  const structuredData = getBlogJsonLd(blog, slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="flex w-full flex-col gap-4 px-[24px] py-[36px] lg:gap-14 lg:px-[100px] lg:py-[50px] xl:gap-12 xl:px-[80px] xl:py-[40px] 2xl:gap-14 2xl:px-[150px] 2xl:py-[50px]">
        <main className="flex flex-col gap-4 lg:gap-[36px] xl:gap-[30px] 2xl:gap-[36px]">
          {blog?.banner_image ? (
            <Image
              src={blog?.banner_image}
              alt={blog?.title ?? 'Blog featured image'}
              width={1720}
              height={430}
              loading="lazy"
              className="h-[128px] w-full rounded-[16px] object-cover lg:h-[430px] lg:rounded-[36px] xl:h-[360px] 2xl:h-[430px]"
            />
          ) : (
            <></>
          )}
          <BlogHeader
            title={blog?.title ?? ''}
            publication_date={blog?.publication_date ?? ''}
          />
          <article className="lg:mt-4 lg:flex lg:gap-x-[75px] xl:gap-x-[120px] 2xl:gap-x-[150px]">
            <div className="lg:flex-1">
              <MainContent
                isCommentsEnabled={blog?.comments_enabled}
                content={blog?.content ?? ''}
                blogTitle={blog?.title}
              />
            </div>
            <aside className="hidden lg:flex lg:w-[340px] lg:flex-shrink-0 lg:flex-col lg:gap-6 xl:gap-5 2xl:w-[396px] 2xl:gap-6">
              <AuthorCard {...authorDetails} />
              {/* <NewsletterSignup /> */}
              <LatestPosts currentBlogId={blog?._id} />
            </aside>
          </article>
        </main>
        <YouMayAlsoLike category={blog?.categories || []} />
        <CtaBannerHero />
      </div>
    </>
  );
};

export default BlogDetail;
