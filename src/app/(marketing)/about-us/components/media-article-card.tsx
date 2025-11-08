import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { cn, getImageUrl } from '@/lib/utils';

interface MediaArticleCardProps {
  onlyShowTitle?: boolean;
  title: string;
  image: string;
  slug: string;
  className?: string;
}

const MediaAritcleCard = ({
  onlyShowTitle,
  title,
  image,
  slug,
  className,
}: MediaArticleCardProps) => {
  return (
    <div
      className={cn(
        'flex items-center rounded-[16px] border border-[#E5E5E5] bg-white lg:h-[320px] lg:w-[350px] lg:flex-col lg:overflow-hidden lg:rounded-[16px] lg:bg-transparent xl:h-[360px] xl:w-[400px]',
        className
      )}
    >
      <Image
        src={getImageUrl(image)}
        alt={title}
        width={450}
        height={240}
        className="h-[120px] w-[140px] rounded-l-[16px] object-cover lg:h-[200px] lg:w-[350px] lg:rounded-t-[16px] lg:rounded-b-none xl:h-[220px] xl:w-[400px] 2xl:h-[240px] 2xl:w-full 2xl:max-w-[450px]"
      />

      <div className="flex h-[120px] w-full flex-col items-start gap-4 rounded-r-[16px] border-0 bg-white px-[12px] py-[10px] lg:h-[120px] lg:w-[350px] lg:rounded-t-none lg:rounded-b-[16px] lg:px-6 lg:py-4 xl:h-[140px] xl:w-[400px] xl:px-9 xl:py-6">
        <p className="font-secondary h3-body-regular line-clamp-4 hidden font-normal text-[#400E4D] lg:block lg:leading-[24px]">
          {title}
        </p>
        <p className="font-secondary h6-body4-regular line-clamp-3! block leading-[18px] font-normal text-[#400E4D] lg:line-clamp-4! lg:hidden!">
          {title}
        </p>

        <Link className="cursor-pointer" href={`/blogs/${slug}`}>
          <button className="flex items-center justify-center gap-2.5 rounded-[23px] bg-[#C6F806] px-4 py-2">
            <span className="font-secondary h5-body3-regular leading-[12px] font-medium text-[#400E4D] lg:leading-[20px]">
              Read Article
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default MediaAritcleCard;
