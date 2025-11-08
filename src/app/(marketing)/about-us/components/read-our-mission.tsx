'use client';

import React from 'react';

import Image from 'next/image';

import { Star } from 'lucide-react';

import InfiniteScrollText from '@/components/infinite-scroll-text';

import { getImageUrl } from '@/lib/utils';

import ReadOurMissionButton from './read-our-mission-button';

type Props = {};

const ReadOurMission = (props: Props) => {
  const scrollTexts = [
    'Connections',
    'Creators',
    'Collaboration',
    'Connections',
    'Creators',
    'Collaboration',
    'Connections',
    'Creators',
    'Collaboration',
    'Connections',
    'Creators',
    'Collaboration',
    'Connections',
    'Creators',
    'Collaboration',
    'Connections',
    'Creators',
    'Collaboration',
  ];

  return (
    <div className="flex flex-col">
      <div className="relative flex flex-col gap-4 px-4 lg:flex-row lg:items-start lg:gap-2 lg:px-0">
        <Image
          src={getImageUrl('marketing/about-us/ellipses-group.svg')}
          alt="Ellipses Group"
          width={291}
          height={362}
          className="h-[120px] w-[120px] lg:h-[362px] lg:w-[291px]"
        />
        <div className="mt-4 flex w-full flex-col gap-4 lg:mt-[60px] lg:gap-[24px] xl:mt-[77px] xl:gap-[32px]">
          <div className="flex justify-start">
            <ReadOurMissionButton />
          </div>
          <span className="font-secondary lg:font-primary text-primary h2-subheading-bold hidden w-full px-2 text-left leading-[24px] lg:block lg:w-11/12 lg:px-0 lg:text-left lg:leading-[30px] lg:font-bold">
            CapCons empowers creators, brands, entrepreneurs, and storytellers
            by building dynamic, interest-based communities on a social
            networking platform where ambitions spark, ideas are challenged and
            refined, and growth is driven by gamification.
          </span>
          <span className="font-secondary text-[16px] lg:font-primary text-primary block w-full px-2 text-left leading-[20px] lg:hidden  ">
            CapCons empowers creators, brands, entrepreneurs, and storytellers
            by building dynamic, interest-based communities on a social
            networking platform where ambitions spark, ideas are challenged and
            refined, and growth is driven by gamification.
          </span>
        </div>
      </div>
      <div className="relative w-full overflow-hidden">
        {/* Desktop Banner */}
        <div className="relative hidden lg:block">
          <Image
            src={getImageUrl('marketing/about-us/banner-strip-rectangle.svg')}
            alt="Group Lines"
            width={2000}
            height={100}
            className="w-full"
          />
          <InfiniteScrollText
            texts={scrollTexts}
            className="mt-3"
            textClassName="text-white font-bold text-[50px]"
            speed={1}
            rotation="-4.8deg"
            iconSpacing="100px"
            itemSpacing="100px"
          />
        </div>

        <div className="relative block lg:hidden">
          <Image
            src={getImageUrl('marketing/about-us/banner-strip-rectangle-mobile.svg')}
            alt="Group Lines"
            width={2000}
            height={100}
            className="w-full h-[150px]"
          />
          <InfiniteScrollText
            texts={scrollTexts}
            className='mt-2'
            textClassName="text-white font-bold text-sm"
            speed={0.5}
            rotation="-6.8deg"
            iconSpacing="0.5rem"
            itemSpacing="1.5rem"
          />
        </div>
      </div>
    </div>
  );
};

export default ReadOurMission;
