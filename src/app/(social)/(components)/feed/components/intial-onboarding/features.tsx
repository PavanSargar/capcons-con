'use client';

import { getImageUrl } from '@/lib';

import React from 'react';

import Image from 'next/image';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type Props = {};

const features = [
  {
    title: 'Grow and Engage on Your Terms',
    description:
      'Strengthen connections, boost engagement, and build a thriving community—monetize without ads or algorithms.',
    image: getImageUrl('social/feed/feed-1.png'),
  },
  {
    title: 'Circles for Deeper Connections',
    description:
      'Create private spaces for focused discussions, niche interests, and VIP groups.',
    image: getImageUrl('social/feed/feed-2.png'),
  },
  {
    title: 'Engage Live with Your Community',
    description:
      'Host livestreams, Q&As, and exclusive sessions—all right inside your community.',
    image: getImageUrl('social/feed/feed-1.png'),
  },
];

const Features = (props: Props) => {
  return (
    <div className="mx-auto flex w-full flex-col gap-12">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="gap-4">
          {features?.map((feature) => (
            <CarouselItem
              key={feature.title}
              className="pl-6 md:basis-1/2 lg:basis-2/4 max-w-[350px]"
            >
              <FeatureCard {...feature} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="bg-primary-blue-gem grid h-[300px] lg:h-[430px] w-full grid-cols-1 lg:grid-cols-2 rounded-[16px]">
        <Image
          src={getImageUrl('social/feed/video-bg.png')}
          alt=""
          width={300}
          height={300}
          className="h-[430px] w-full object-cover rounded-l-[16px]"
        />
        <div className="flex h-[430px] flex-col items-start justify-center gap-6 px-8 py-8">
          <span className="text-secondary-lime font-secondary block text-[36px] leading-[48px] font-bold">
            Customise your profile as you want.
          </span>
          <div className="flex flex-col gap-2">
            <span className="block cursor-pointer text-white underline">
              Pick color style
            </span>
            <span className="block cursor-pointer text-white underline">
              Customise navigation bar
            </span>
            <span className="block cursor-pointer text-white underline">
              Upload personal branding
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;

interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
}

const FeatureCard = ({ title, description, image }: FeatureCardProps) => {
  return (
    <div
      className="h-[440px] w-[350px] rounded-[20px]"
      style={{
        background:
          'linear-gradient(180deg, #020916 0%, #3C4E8E 52.5%, #782365 100%)',
      }}
    >
      <Image
        className="w-full rounded-t-[20px]"
        alt=""
        src={image}
        width={300}
        height={300}
      />
      <div className="h-full w-full rounded-b-[20px]">
        <span className="font-primary mt-6 block text-center text-[20px] leading-[20px] font-bold tracking-[-0.4px] text-white">
          {title}
        </span>
        <span className="font-primary block p-6 text-center text-[14px] leading-[18px] font-medium tracking-[-0.28px] text-white">
          {description}
        </span>
      </div>
    </div>
  );
};
