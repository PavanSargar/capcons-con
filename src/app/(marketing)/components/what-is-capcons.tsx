'use client';

import React from 'react';

import Image from 'next/image';

import AutoScroll from 'embla-carousel-auto-scroll';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { cn, getImageUrl } from '@/lib/utils';

type WhatIsCapconsProps = {};

const WhatIsCapcons = (props: WhatIsCapconsProps) => {
  const logos = [
    {
      src: getImageUrl('marketing/landing/google-logo.svg'),
      alt: 'google-logo',
      width: 200,
      height: 200,
    },
    {
      src: getImageUrl('marketing/landing/woodland-logo.svg'),
      alt: 'woodland-logo',
      width: 240,
      height: 240,
    },
    {
      src: getImageUrl('marketing/landing/mongodb-logo.svg'),
      alt: 'mongodb-logo',
      width: 240,
      height: 240,
    },
    {
      src: getImageUrl('marketing/landing/vsm-logo.svg'),
      alt: 'vsm-logo',
      width: 200,
      height: 200,
    },
    {
      src: getImageUrl('marketing/landing/woodsport-logo.svg'),
      alt: 'woodsport-logo',
      width: 160,
      height: 160,
    },
  ];

  return (
    <div className="flex flex-col gap-[32px] lg:gap-[48px]">
      <div className="flex flex-col gap-3">
        <p className="h4-body2-medium font-secondary text-primary-blue-gem leading-normal">
          What is CapCons?
        </p>
        <h2 className="h0-marketing-heading-bold font-primary hidden leading-normal text-[#2E134D] lg:block">
          A New Kind of Social Platform—One You Own
        </h2>
        <h2 className="font-primary block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
          A New Kind of Social Platform—One You Own
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-6 lg:flex-nowrap">
        <WhatISCapconsCard
          bgClassname="bg-[#D0AEE9]"
          image={getImageUrl('marketing/landing/capcons-circle-1.png')}
          description="CapCons is where creators, brands, and builders grow communities on
          their own terms."
          imgClassname="mb-[-1rem] h-[220px] w-full lg:h-[240px] xl:h-[250px] 2xl:h-[300px] 4xl:h-[333px] 2xl:w-[300px]"
        />
        <WhatISCapconsCard
          bgClassname="bg-[#AAC6F7]"
          image={getImageUrl('marketing/landing/capcons-circle-3.png')}
          description="We call them Circles—custom spaces for connection, creativity, and commerce."
          imgClassname="mb-5"
        />
        <WhatISCapconsCard
          bgClassname="bg-[#FED05E]"
          image={getImageUrl('marketing/landing/capcons-circle-2.png')}
          description="No distractions. No gatekeepers. Just your people, your rules, and your rhythm."
          imgClassname="mb-[-1.6rem] h-[220px] w-full lg:h-[240px] xl:h-[250px] 2xl:h-[300px] 4xl:h-[333px] 2xl:w-[300px]"
        />
      </div>

      <div className="relative flex w-full items-center justify-center">
        <Image
          src={getImageUrl('marketing/landing/fade-eclipse-left.svg')}
          alt="eclipse-fade-left"
          width={100}
          height={100}
          className="absolute top-0 left-0 z-10 hidden object-cover lg:block"
        />
        <Image
          src={getImageUrl('marketing/landing/fade-eclipse-left.svg')}
          alt="eclipse-fade-right"
          width={100}
          height={100}
          className="absolute top-0 right-0 z-10 hidden object-cover lg:block"
        />

        <div className="w-full">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
              skipSnaps: false,
              dragFree: true,
            }}
            plugins={[
              AutoScroll({
                speed: 1,
                startDelay: 0,
                stopOnInteraction: false,
                stopOnMouseEnter: false,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-2 gap-10 md:-ml-8 lg:gap-4">
              {[...logos, ...logos].map((logo, index) => (
                <CarouselItem
                  key={index}
                  className="basis-1/3 items-center justify-center pl-8 md:pl-8 lg:basis-1/5"
                >
                  <div className="flex h-[150px] w-[150px] items-center justify-center p-4">
                    <Image
                      className="object-contain"
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default WhatIsCapcons;

interface WhatISCapconsCardProps {
  description: string;
  image: string;
  bgClassname: string;
  imgClassname?: string;
}

const WhatISCapconsCard = ({
  description,
  image = getImageUrl('marketing/landing/capcons-circle-page.png'),
  bgClassname = 'bg-[#D0AEE9]',
  imgClassname = '',
}: WhatISCapconsCardProps) => {
  return (
    <div
      className={cn(
        'relative flex h-[400px] w-full flex-col items-center justify-end rounded-[16px] lg:h-[450px] xl:h-[490px] 2xl:h-[583px]',
        bgClassname
      )}
    >
      <div className="flex flex-col items-center justify-end">
        <Image
          src={image}
          alt="capcons-circle-page"
          width={299}
          height={333}
          className={cn(
            '4xl:h-[333px] h-[220px] object-contain lg:h-[200px] xl:h-[250px] 2xl:h-[300px] 2xl:w-[300px]',
            imgClassname
          )}
        />
        <div
          className={cn(
            're;ative right-0 bottom-0 left-0 h-fit rounded-b-[16px] p-[28px] shadow-[0_-12px_60px_0_rgba(0,0,0,0.25)] lg:h-[186px] lg:px-[40px] lg:py-[48px] 2xl:h-[200px] 2xl:px-[40px] 2xl:py-[48px]',
            bgClassname
          )}
        >
          <span className="font-secondary 4xl:text-[24px] 3xl:leading-[30px] text-[16px] leading-[20px] font-medium text-black lg:text-[18px] lg:leading-normal 2xl:text-[20px]">
            {description}
          </span>
        </div>
      </div>
    </div>
  );
};
