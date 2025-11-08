import RightArrow from '@/assets/icons/RightArrow';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  // CarouselNext,
  // CarouselPrevious,
} from '@/components/ui/carousel';

import { blogApi } from '@/lib/api';
import type { Blog } from '@/lib/api/types';
import { cn, getImageUrl } from '@/lib/utils';

interface YouMayAlsoLikeProps {
  category: string[];
}

const YouMayAlsoLike = async ({ category }: YouMayAlsoLikeProps) => {
  let blogs: Blog[] = [];

  try {
    const { data } = await blogApi.getBlogsByCategory({
      category: category,
      page: 1,
      length: 5,
    });
    blogs = data || [];
  } catch (error) {
    console.error('Error fetching blogs by category:', error);
    blogs = [];
  }

  if (!blogs || blogs.length === 0) {
    return null;
  }

  const BlogCard = ({ blog }: { blog: Blog }) => (
    <Link href={`/blogs/${blog.slug}`}>
      <div className="relative h-[165px] w-[165px] overflow-hidden rounded-[24px] lg:h-[440px] lg:w-[410px] xl:h-[360px] xl:w-[340px] 2xl:h-[440px] 2xl:w-[410px]">
        <Image
          src={getImageUrl(
            blog.banner_image || 'marketing/blogs/blog-featured-img.png'
          )}
          alt={blog.title}
          width={410}
          height={440}
          loading="lazy"
          className="h-full w-full rounded-[24px] object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%)',
          }}
        />
        <div className="absolute right-0 bottom-0 left-0 p-6">
          {/* Mobile */}
          <h3 className="font-primary font-regular h7-extra-small-regular text-white lg:hidden">
            {blog.title}
          </h3>
          {/* Desktop */}
          <h3 className="font-primary font-regular h2-subheading-bold hidden text-white lg:block">
            {blog.title}
          </h3>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="flex flex-col gap-3 lg:gap-9 xl:gap-7 2xl:gap-9">
      <div className="flex items-center justify-between">
        {/* Mobile */}
        <h3 className="text-primary font-primary h5-body3-bold flex-1 text-center lg:hidden">
          You may also like
        </h3>
        {/* Desktop */}
        <h3 className="text-primary font-primary h1-heading-bold hidden flex-1 text-left lg:block">
          You may also like
        </h3>
        <Link className="hidden w-auto lg:block" href="/blogs">
          <Button
            variant="ghost"
            className="bg-secondary-lime font-secondary text-primary h3-body1-medium flex h-[48px] w-fit items-center gap-2 rounded-[43px] px-[18px] py-[12px] shadow-xs xl:h-[42px] xl:px-[16px] xl:py-[10px] 2xl:h-[48px] 2xl:px-[18px] 2xl:py-[12px]"
          >
            See all
            <RightArrow height={20} width={20} />
          </Button>
        </Link>
      </div>

      {/* Desktop: Carousel layout */}
      <div className="hidden lg:block">
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent className="gap-[28px] xl:gap-[22px] 2xl:gap-[28px]">
            {blogs.map((blog, index) => (
              <CarouselItem
                key={blog._id}
                className={cn(
                  'basis-[410px] pl-5 xl:basis-[340px] 2xl:basis-[410px]',
                  index === blogs.length - 1 &&
                    'mr-[28px] xl:mr-[22px] 2xl:mr-[28px]'
                )}
              >
                <BlogCard blog={blog} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Mobile: Carousel layout */}
      <div className="overflow-hidden lg:hidden">
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 gap-3">
            {blogs.map((blog, index) => (
              <CarouselItem key={blog._id} className="basis-[165px] pl-4">
                <BlogCard blog={blog} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
      <div className="flex items-center justify-center lg:hidden">
        <Link className="w-auto" href="/blogs">
          <Button
            variant="ghost"
            className="bg-secondary-lime font-secondary text-primary h6-body4-medium flex h-[34px] w-fit items-center gap-2 rounded-[43px] px-[24px] py-[8px] shadow-xs"
          >
            See All
            <RightArrow height={20} width={20} />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default YouMayAlsoLike;
