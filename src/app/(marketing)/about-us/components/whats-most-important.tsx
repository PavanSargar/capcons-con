'use client';

import React from 'react';

import Image from 'next/image';

import AutoScroll from 'embla-carousel-auto-scroll';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { getImageUrl } from '@/lib/utils';

import HighlightButton from './highlight-button';

type Props = {};

interface ValueCard {
  id: string;
  title: string;
  description: string;
  image: string;
}

const valuesData: ValueCard[] = [
  {
    id: 'empowerment',
    title: 'Empowerment',
    description:
      'Provides creators with tools like Courses, Livestreams, and Chats to engage and grow their communities.',
    image: 'marketing/about-us/empowerment.png',
  },
  {
    id: 'accountability',
    title: 'Accountability',
    description:
      'Customizable privacy settings (Public, Private, Ghost, Anonymous) give users control over their interactions.',
    image: 'marketing/about-us/accountability.png',
  },

  {
    id: 'education',
    title: 'Education',
    description:
      'Supports knowledge sharing through interactive courses and educational content.',
    image: 'marketing/about-us/education.png',
  },
  {
    id: 'inclusivity',
    title: 'Inclusivity',
    description:
      'Provides flexible engagement options, creating a safe and welcoming space for diverse communities.',
    image: 'marketing/about-us/inclusivity.png',
  },
  {
    id: 'transparency',
    title: 'Transparency',
    description:
      'Eliminates ads and algorithms, ensuring content reaches the intended audience without manipulation.',
    image: 'marketing/about-us/transparency.png',
  },
  {
    id: 'community',
    title: 'Community',
    description:
      'Prioritizes authentic, interest-driven connections, helping users build meaningful relationships.',
    image: 'marketing/about-us/community.png',
  },
];

const WhatsMostImportant = (props: Props) => {
  return (
    <div className="4xl:px-[100px] px-[24px] lg:px-[60px]">
      <div className="3xl:gap-[12px] mb-[48px] flex flex-col gap-1 text-center">
        <h2 className="font-primary text-primary text-[20px] leading-[30px] font-bold lg:mb-4 lg:text-[40px] lg:leading-[48px]">
          What's{' '}
          <HighlightButton
            variant="primary"
            className="text-[16px] lg:text-[24px] 2xl:text-[32px]"
            text="Most"
          />
        </h2>
        <h2 className="font-primary text-primary text-[20px] leading-[30px] font-bold lg:text-[40px] lg:leading-[48px]">
          <HighlightButton
            variant="primary"
            text="Important"
            className="mr-2 text-[16px] lg:text-[24px] 2xl:text-[32px]"
          />
          to us
        </h2>
      </div>

      <div className="block lg:hidden">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[
            AutoScroll({
              speed: 0.5,
              startDelay: 0,
              stopOnInteraction: false,
              stopOnMouseEnter: false,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="">
            {valuesData.map((value) => (
              <CarouselItem key={value.id} className="basis-[calc(100%-12rem)]">
                <WhatsMostImportantCard value={value} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Desktop Grid */}
      <div className="hidden flex-wrap lg:items-stretch justify-center gap-[24px] lg:flex lg:gap-[24px] xl:gap-[32px]">
        {valuesData.map((value) => (
          <WhatsMostImportantCard key={value.id} value={value} />
        ))}
      </div>
    </div>
  );
};

export default WhatsMostImportant;

export const WhatsMostImportantCard = ({ value }: { value: ValueCard }) => {
  return (
    <div className="flex h-[250px] w-[170px] flex-col rounded-[16px] bg-white shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] lg:h-[360px] lg:w-[320px] lg:rounded-[24px] lg:bg-[#F6F6F6] lg:shadow-none xl:h-[360px] xl:w-[340px]">
      <div className="flex flex-1 w-full flex-col items-start gap-[14px] rounded-t-[16px] px-[12px] py-[16px] lg:w-[320px] lg:rounded-t-[24px] lg:px-4 lg:py-3 xl:w-[340px] xl:px-6 xl:py-4">
        <h3 className="font-primary text-[14px] leading-[18px] font-bold text-[#400E4D] lg:text-2xl lg:leading-[30px]">
          {value.title}
        </h3>
        <p className="font-secondary text-[12px] leading-[16px] font-normal text-[#400E4D] lg:text-base lg:leading-5">
          {value.description}
        </p>
      </div>

      <div className="relative h-[120px] w-full overflow-hidden rounded-[16px] lg:h-[172px] lg:w-[320px] lg:rounded-[24px] xl:h-[184px] xl:w-[340px] 2xl:h-[200px]">
        <Image
          src={getImageUrl(value.image)}
          alt={value.title}
          fill
          className="object-cover"
          sizes="100%"
        />
      </div>
      
    </div>
  );
};
