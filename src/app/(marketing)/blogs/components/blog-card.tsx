'use client';

import { Circle, Share, Share2 } from '@/assets/icons';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { cn, getImageUrl } from '@/lib/utils';

interface BlogCardProps {
  title: string;
  description: string;
  image: string;
  slug: string;
  time?: string;
  type?: 'blog' | 'article' | 'archive';
  author?: string;
  categories?: string[];
}

// Article Card Component
const ArticleCard = ({ title, description, image, slug, time, author, categories }: BlogCardProps) => {
  const imageUrl = getImageUrl(image);

  const handleBlogClick = (e: React.MouseEvent) => {
    try {
      sendGTMEvent({
        event: GTM_EVENTS.ENGAGEMENT.BLOG_READ,
        blog_title: title,
        blog_slug: slug,
        blog_type: 'article',
        blog_categories: categories,
        blog_author: author,
        click_location: 'blog_card',
      });
    } catch (error) {
      console.error('Error sending GTM event:', error);
    }
  };

  return (
    <Link
      href={`/blogs/${slug}`}
      onClick={handleBlogClick}
      className="4xl:max-w-[783px]! 3xl:w-[500px]! block w-full md:w-fit lg:max-w-[600px]! lg:w-[380px] xl:max-w-[657px]! xl:w-[400px] 2xl:max-w-[500px]"
    >
      <div className="3xl:w-[783px] flex w-full flex-row items-center gap-2 lg:w-[600px]! lg:gap-5 xl:gap-4 2xl:gap-5 2xl:w-[657px]!">
        <div className="relative mb-[10px] h-[85px] w-[137px] flex-shrink-0 overflow-hidden rounded-[8px] lg:h-[240px] lg:w-[300px] lg:rounded-[24px] xl:h-[200px] xl:w-[260px] 2xl:h-[240px] 2xl:w-[300px] lg:w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            loading="lazy"
            className="h-[85px] w-[137px] object-cover lg:h-[216px]! lg:h-auto lg:w-[150px] xl:w-[260px] 2xl:w-[300px]"
          />
        </div>
        <div className="flex w-fit flex-col lg:w-full lg:gap-3 2xl:gap-4">
          <div className="flex flex-col gap-[4px] lg:gap-2">
            <div className="font-secondary flex w-fit items-center justify-center gap-2.5 rounded-[20px] bg-[#F2EDED99] px-[16px] py-[6px] lg:hidden">
              <span className="font-secondary text-[10px] leading-[12px] font-normal! text-[#2E134D]">
                {categories?.[0]}
              </span>
            </div>
            <h2 className="font-primary line-clamp-2! w-full font-bold text-[#2C1B3D]">
              {/* Mobile */}
              <span className="font-secondary block! text-[12px] leading-[14px] font-bold lg:hidden!">
                {title}
              </span>
              {/* Desktop */}
              <span className="3xl:text-[24px] hidden! font-bold lg:block! lg:text-[22px]">
                {title}
              </span>
            </h2>
            <p className="font-secondary line-clamp-2! w-full text-[#2C1B3D]">
              {/* Mobile */}
              <span className="font-secondary block! text-[10px] leading-[12px] font-normal lg:hidden!">
                {description}
              </span>
              {/* Desktop */}
              <span className="3xl:text-[16px] hidden! font-normal lg:block! lg:text-[14px]">
                {description}
              </span>
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-secondary text-[10px] leading-[12px] font-normal text-[#2E134D] lg:text-[12px]">
                {author}
              </span>
              <Circle />
              <span className="font-secondary text-[10px] leading-[12px] font-normal text-[#2E134D] lg:text-[12px]">
                {time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Share2 className="h-3 w-3 fill-[#2E134D] lg:h-4 lg:w-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Blog Card Component
const BlogCardComponent = ({ title, description, image, slug, time, author, categories }: BlogCardProps) => {
  const imageUrl = getImageUrl(image);

  const handleBlogClick = (e: React.MouseEvent) => {
    try {
      sendGTMEvent({
        event: GTM_EVENTS.ENGAGEMENT.BLOG_READ,
        blog_title: title,
        blog_slug: slug,
        blog_type: 'blog',
        blog_categories: categories,
        blog_author: author,
        click_location: 'blog_card',
      });
    } catch (error) {
      console.error('Error sending GTM event:', error);
    }
  };

  return (
    <Link
      href={`/blogs/${slug}`}
      onClick={handleBlogClick}
      className="3xl:w-[500px]! block w-full md:w-fit lg:w-[380px] xl:w-[400px] 2xl:max-w-[500px]"
    >
      <div className="flex w-full flex-col">
        <div className="relative mb-[10px] h-[240px] flex-shrink-0 overflow-hidden rounded-[24px] lg:w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            loading="lazy"
            className="w-[500px] object-cover"
          />
          {categories && categories.length > 0 && (
            <div className="font-secondary absolute top-2 left-2 flex w-fit items-center justify-center gap-2.5 rounded-[20px] bg-[#F2EDED99] px-6 py-2">
              <span className="h7-extra-small-medium font-secondary text-[#2E134D]">
                {categories[0]}
              </span>
            </div>
          )}
        </div>
        <div className="flex w-fit flex-col lg:w-full lg:gap-3 2xl:gap-4">
          <div className="flex flex-col gap-[4px] lg:gap-2">
            <h2 className="font-primary line-clamp-2! w-full font-bold text-[#2E134D]">
              {/* Mobile */}
              <span className="h4-body2-semibold font-secondary line-clamp-2 block! leading-[12px] font-bold lg:hidden!">
                {title}
              </span>
              {/* Desktop */}
              <span className="lg:text-[22px] 3xl:text-[24px]  hidden! w-11/12 font-bold lg:block!">
                {title}
              </span>
            </h2>
            <p className="font-secondary line-clamp-2! w-full text-[#2E134D]">
              {/* Mobile */}
              <span className="h7-extra-small-regular font-secondary line-clamp-2 block! leading-[12px] font-normal lg:hidden!">
                {description}
              </span>
              {/* Desktop */}
              <span className="lg:text-[16px] 3xl:text-[18px] hidden! w-11/12 font-normal lg:block!">
                {description}
              </span>
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-secondary text-[10px] leading-[12px] font-normal text-[#2E134D] lg:text-[12px]">
                {author}
              </span>
              <Circle />
              <span className="font-secondary text-[10px] leading-[12px] font-normal text-[#2E134D] lg:text-[12px]">
                {time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Share2 className="h-3 w-3 fill-[#2E134D] lg:h-4 lg:w-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Archive Card Component
const ArchiveCard = ({ title, description, image, slug, time, author, categories }: BlogCardProps) => {
  const imageUrl = getImageUrl(image);

  const handleBlogClick = (e: React.MouseEvent) => {
    try {
      sendGTMEvent({
        event: GTM_EVENTS.ENGAGEMENT.BLOG_READ,
        blog_title: title,
        blog_slug: slug,
        blog_type: 'archive',
        blog_categories: categories,
        blog_author: author,
        click_location: 'blog_card',
      });
    } catch (error) {
      console.error('Error sending GTM event:', error);
    }
  };

  return (
    <Link
      href={`/blogs/${slug}`}
      onClick={handleBlogClick}
      className="3xl:w-[500px]! block w-full md:w-fit lg:w-[380px] xl:w-[400px] 2xl:w-[430px]! 2xl:max-w-[500px]"
    >
      <div className="3xl:w-[500px]! flex w-full flex-col 2xl:w-[480px]!">
        <div className="3xl:w-[460px]! relative mb-[10px] h-[240px] flex-shrink-0 overflow-hidden rounded-[24px] lg:w-[380px] lg:w-full 2xl:w-[430px]!">
          <Image
            src={imageUrl}
            alt={title}
            fill
            loading="lazy"
            className="lg:w-full object-cover"
          />
        </div>
        <div className="flex w-fit flex-col lg:w-full lg:gap-3 2xl:gap-4">
          <div className="flex flex-col gap-[4px] lg:gap-2">
            <h2 className="font-primary line-clamp-2! w-full font-bold text-[#2E134D]">
              {/* Mobile */}
              <span className="h4-body2-semibold font-secondary line-clamp-2 block! leading-normal font-bold lg:hidden!">
                {title}
              </span>
              {/* Desktop */}
              <span className="lg:text-[22px] 3xl:text-[24px] hidden! w-11/12 font-bold lg:block!">
                {title}
              </span>
            </h2>
            <p className="font-secondary line-clamp-2! w-full text-[#2E134D]">
              {/* Mobile */}
              <span className="h7-extra-small-regular font-secondary line-clamp-2 block! leading-[12px] font-normal lg:hidden!">
                {description}
              </span>
              {/* Desktop */}
              <span className="lg:text-[16px] 3xl:text-[18px] hidden! w-11/12 font-normal lg:block!">
                {description}
              </span>
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-secondary text-[10px] leading-[12px] font-normal text-[#2E134D] lg:text-[12px]">
                {author}
              </span>
              <Circle />
              <span className="font-secondary text-[10px] leading-[12px] font-normal text-[#2E134D] lg:text-[12px]">
                {time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Share2 className="h-3 w-3 fill-[#2E134D] lg:h-4 lg:w-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Main BlogCard component that returns different components based on type
const BlogCard = ({
  title,
  description,
  image,
  slug,
  time = '3 mins ago',
  type = 'blog',
  author = 'Anonymous',
  categories = ['General'],
}: BlogCardProps) => {
  const props = { title, description, image, slug, time, author, categories };

  switch (type) {
    case 'article':
      return <ArticleCard {...props} />;
    case 'archive':
      return <ArchiveCard {...props} />;
    case 'blog':
    default:
      return <BlogCardComponent {...props} />;
  }
};

export default BlogCard;
