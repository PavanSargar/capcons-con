import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Blog } from '@/lib/api/types';
import { getBlogDescription } from '@/lib/helpers';
import { formatDate, getImageUrl } from '@/lib/utils';

import Categories from './categories';

interface FeaturedBlogsProps {
  blog: Blog;
}

const FeaturedBlogs = ({ blog }: FeaturedBlogsProps) => {
  const bgImage = getImageUrl(
    blog?.banner_image || 'marketing/blogs/blog-featured-img.png'
  );

  return (
    <Link href={`/blogs/${blog?.slug}`}>
      <div className="relative h-[360px] w-full rounded-[24px] overflow-hidden lg:h-[696px] xl:h-[580px] 2xl:h-[696px]">
        <Image
          src={bgImage}
          alt={blog?.title || 'Featured blog image'}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 100vw"
        />

        <div className="bg-featured-blogs-gradient absolute inset-0" />

        <div className="absolute bottom-0 left-0 z-10 flex h-full w-full flex-col justify-end gap-[6px] px-[24px] py-[28px] lg:gap-3 lg:px-[40px] lg:pt-[16px] lg:pb-[40px] xl:px-[32px] xl:pb-[32px] xl:gap-2 2xl:gap-5 2xl:px-[40px] 2xl:pb-[40px]">
          <Categories categoryList={blog?.categories} />
          {/* Mobile */}
          <h1 className="font-secondary w-full h6-body4-bold text-white lg:hidden">
            {blog?.title}
          </h1>
          {/* Desktop */}
          <h1 className="font-primary w-8/12 h0-marketing-heading-bold text-white hidden lg:block">
            {blog?.title}
          </h1>
          {/* Mobile */}
          <p className="font-secondary line-clamp-2 h7-extra-small-regular text-white lg:hidden">
            {getBlogDescription(blog)}
          </p>
          {/* Desktop */}
          <p className="font-secondary line-clamp-2 mb-1 h3-body1-regular text-white hidden lg:block">
            {getBlogDescription(blog)}
          </p>
          {/* Mobile */}
          <span className="font-secondary h7-extra-small-light text-white lg:hidden">
            {formatDate(blog?.publication_date)}
          </span>
          {/* Desktop */}
          <span className="font-secondary h6-body4-light text-white hidden lg:block">
            {formatDate(blog?.publication_date)}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default FeaturedBlogs;
