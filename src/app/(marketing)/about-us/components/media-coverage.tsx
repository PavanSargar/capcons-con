'use client';

import RightArrow from '@/assets/icons/RightArrow';

import React from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import FadeInOnScroll from '@/components/fade-in-on-scroll';

import { getImageUrl } from '@/lib/utils';

import MediaArticleList from './media-article-list';
import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';

type Props = {};

const MediaCoverage = (props: Props) => {
  const router = useRouter();

  const img1 = getImageUrl('marketing/about-us/media-coverage-1.png');
  const img2 = getImageUrl('marketing/about-us/media-coverage-2.png');
  const img3 = getImageUrl('marketing/about-us/media-coverage-3.png');

  const handleSeeNewsAndPress = () => {
    router.push('/blogs');
    sendGTMEvent({
      event: GTM_EVENTS.NAVIGATION.MEDIA_COVERAGE_SEE_NEWS_AND_PRESS_CLICK,
      label: 'See news and press',
    });
  };

  return (
    <div className="relative mt-8 lg:mt-[100px] flex flex-col gap-10 px-4 md:px-8 lg:px-[180px] 2xl:px-[250px]">
      <div className="flex flex-col items-center justify-between lg:flex-row">
        <div className="flex max-w-[600px] flex-col gap-2 lg:gap-4">
          <h2 className="font-primary text-[20px] font-bold lg:text-[40px]">
            Media Coverage
          </h2>
          <span className="font-secondary w-11/12 text-[12px] leading-[12px] font-medium text-[#400E4D] lg:text-[20px] lg:leading-[24px]">
            To know more about us, visit our press page for the latest headlines
            about CapCons, Company announcements and product updates.
          </span>
          <button
            onClick={handleSeeNewsAndPress}
            className="font-secondary text-primary-blue-gem flex cursor-pointer items-center gap-2 text-[12px] leading-[16px] lg:text-[20px] lg:leading-[24px]"
          >
            See news and press <RightArrow color="#39089D" />
          </button>
        </div>
        <div className="relative hidden h-[489px] w-[606px] lg:block">
          <FadeInOnScroll className="absolute top-0 left-0" delay={100}>
            <Image
              src={img1}
              alt="media-group"
              width={332}
              height={224}
              className="hidden h-[224px] w-[332px] lg:block"
            />
          </FadeInOnScroll>
          <FadeInOnScroll className="absolute top-1/2 -right-1/2" delay={200}>
            <Image
              src={img2}
              alt="media-group"
              width={349}
              height={263}
              className="hidden h-[263px] w-[349px] -translate-x-1/2 -translate-y-1/2 lg:block"
            />
          </FadeInOnScroll>
          <FadeInOnScroll className="absolute bottom-0 left-0" delay={300}>
            <Image
              src={img3}
              alt="media-group"
              width={257}
              height={211}
              className="hidden h-[211px] w-[257px] lg:block"
            />
          </FadeInOnScroll>
        </div>
      </div>

      <MediaArticleList />
    </div>
  );
};

export default MediaCoverage;
