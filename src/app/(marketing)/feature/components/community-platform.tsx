'use client';

import React, { useEffect, useCallback } from 'react';

import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';

import { getImageUrl } from '@/lib/utils';
import { sendGTMEvent, GTM_EVENTS } from '@/lib/tracking';

interface CommunityPlatformMobileProps {}

const CommunityPlatformMobile = ({}: CommunityPlatformMobileProps) => {
  const [api, setApi] = React.useState<CarouselApi>();



  // Handle Know More button click
  const handleKnowMoreClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.FEATURE.MOBILE_KNOW_MORE,
      button_text: 'Know More',
      section: 'community_platform_mobile',
      page: 'features'
    });
  };

  const images = [
    '/marketing/feature/mobile-1.svg',
    '/marketing/feature/mobile-2.svg',
    '/marketing/feature/mobile-3.svg',
    '/marketing/feature/mobile-4.svg',
    '/marketing/feature/mobile-5.svg',
    '/marketing/feature/mobile-6.svg',
  ];

  // Duplicate images for infinite effect
  const infiniteImages = [...images, ...images, ...images];

  const scrollNext = useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      scrollNext();
    }, 3000); // Auto-scroll every 3 seconds

    return () => clearInterval(interval);
  }, [api, scrollNext]);

  return (
    <div className="flex flex-col gap-[50px] px-[16px] py-[8px] lg:hidden">
      <div className="flex flex-col gap-[10px] mb-[50px]">
        <h3 className="h1-heading-bold font-primary text-right leading-[28px] text-[#2E134D]">
          for <span className="text-[#FF9C00]">Creator</span> and Brands
        </h3>
        <p className="h4-body2-normal font-secondary text-right leading-[16px] text-[#2E134D]">
          Build a home for your community, events, and courses — all under your
          own brand.
        </p>
        <div className="flex items-center justify-end">
          <Button 
            onClick={handleKnowMoreClick}
            className="bg-primary-blue-gem font-secondary h3-body1-medium w-fit rounded-[10px] px-[16px] py-[8px] leading-[18px]">
            Know More
          </Button>
        </div>
      </div>
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
          skipSnaps: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {infiniteImages.map((image, index) => (
            <CarouselItem key={index} className="pl-4 basis-auto">
              <Image
                src={getImageUrl(image)}
                alt={`community-platform-${index + 1}`}
                width={170}
                height={269}
                className="h-[269px] w-[170px] object-contain"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default CommunityPlatformMobile;
