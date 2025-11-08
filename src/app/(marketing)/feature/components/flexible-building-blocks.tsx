'use client';

import { StarFilled } from '@/assets/icons';

import React from 'react';

import AutoScroll from 'embla-carousel-auto-scroll';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

interface FlexibleBuildingBlocksProps {}

const FlexibleBuildingBlocks = (props: FlexibleBuildingBlocksProps) => {
  return (
    <div className="flex flex-col gap-[50px] lg:gap-[100px]">
      <div className="flex flex-col items-start gap-[12px] lg:items-center lg:justify-center lg:gap-[30px]">
        <h2 className="h0-marketing-heading-bold font-primary text-primary-blue-gem hidden text-center lg:block">
          Flexible building blocks
        </h2>
        <h2 className="h1-heading-bold font-primary text-primary-blue-gem text-left leading-[28px] lg:hidden">
          Flexible building blocks
        </h2>
        <span className="h2-subheading-bold font-primary hidden w-full text-center leading-[24px] text-[#2E134D] lg:block lg:w-10/12 lg:leading-[30px]">
          People join communities, courses, and memberships in search of
          valuable relationships. People magic is how they find them—advanced
          technology that makes connecting and collaborating seamless and fun.
        </span>
        <span className="h4-body2-regular font-primary block w-full text-left leading-[16px] text-[#2E134D] lg:hidden">
          People join communities, courses, and memberships in search of
          valuable relationships. People magic is how they find them—advanced
          technology that makes connecting and collaborating seamless and fun.
        </span>
      </div>
      <div className="w-full">
        <Carousel
          opts={{
            align: 'start',
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="gap-4 lg:gap-6">
            <CarouselItem className="basis-[304px]">
              <BuildingBlock title="Challenges" bgColor="#FE9321" />
            </CarouselItem>
            <CarouselItem className="basis-[304px]">
              <BuildingBlock title="Magic Reach" bgColor="#B657FF" />
            </CarouselItem>
            <CarouselItem className="basis-[304px]">
              <BuildingBlock title="Events" bgColor="#F15F74" />
            </CarouselItem>
            <CarouselItem className="basis-[304px]">
              <BuildingBlock title="Commerce" bgColor="#C8DB2A" />
            </CarouselItem>
            <CarouselItem className="basis-[304px]">
              <BuildingBlock title="Courses" bgColor="#2ABDDB" />
            </CarouselItem>
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default FlexibleBuildingBlocks;

interface BuildingBlockProps {
  title: string;
  features?: string[];
  bgColor: string;
}

const BuildingBlock = ({
  title,
  features,
  bgColor = '#FE9321',
}: BuildingBlockProps) => {
  return (
    <div
      style={{ backgroundColor: bgColor }}
      className="flex h-[460px] w-[304px] flex-shrink-0 flex-col gap-6 rounded-[24px] px-[16px] py-[24px] lg:h-[400px] lg:max-w-[300px] lg:gap-[32px] lg:px-[20px] lg:py-[32px] 2xl:h-[500px]"
    >
      <div className='flex items-center justify-center w-full'>
        <div className="flex w-fit items-center justify-center rounded-[53px] bg-[#4A1E70] px-[20px] py-[6px]">
          <span className="font-primary text-[18px] leading-6 font-bold text-[#FBFBFB] lg:text-[20px] 2xl:text-[24px]">
            {title}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-6 lg:gap-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <span
            key={index}
            className="font-secondary flex items-center gap-2 text-[14px] leading-[18px] font-medium text-white lg:text-[16px] lg:leading-[24px]"
          >
            <StarFilled color="#F15F74" className="h-3 w-3 lg:h-4 lg:w-4" />{' '}
            Feature
          </span>
        ))}
      </div>
    </div>
  );
};
