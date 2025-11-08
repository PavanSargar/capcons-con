'use client';

import React from 'react';

import { useRouter } from 'next/navigation';

import AutoScroll from 'embla-carousel-auto-scroll';

import { CustomButton } from '@/components/custom/custom-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { cn, getImageUrl } from '@/lib/utils';

interface WhosCapconsForProps {}

const personas = [
  {
    id: 1,
    image: 'marketing/landing/capcons-for-2.png',
    badge: 'Fashion Influencer',
    name: 'Madelyn Korsgaard',
  },
  //   {
  //     id: 2,
  //     image: 'marketing/landing/capcons-for-1.png',
  //     badge: 'Tech Entrepreneur',
  //     name: 'Alex Chen',
  //   },
  {
    id: 3,
    image: 'marketing/landing/capcons-for-3.png',
    badge: 'Gaming Creator',
    name: 'Zain Geidt',
  },
  {
    id: 4,
    image: 'marketing/landing/capcons-for-4.png',
    badge: 'Yoga Instructor',
    name: 'Kaylynn Schleifer',
  },
  {
    id: 5,
    image: 'marketing/landing/capcons-for-5.png',
    badge: 'Makeup Artist',
    name: 'Kierra Curtis',
  },
  {
    id: 6,
    image: 'marketing/landing/capcons-for-6.png',
    badge: 'Food Vlogger',
    name: 'Wilson Lipshutz',
  },
];

const WhosCapconsFor = ({}: WhosCapconsForProps) => {
  const router = useRouter();
  const handleStartNowClick = () => {
    router.push('/signup');
    sendGTMEvent({
      event: GTM_EVENTS.NAVIGATION.LANDING_START_YOUR_FREE_TRIAL_CLICK,
      cta_location: 'whos_capcons_for_section',
      cta_text: 'Start your free trial',
    });
  };
  return (
    <div className="flex flex-col gap-[42px] lg:gap-[108px]">
      <div className="flex flex-col items-center justify-center gap-[20px] lg:gap-[48px]">
        <div className="flex flex-col gap-3">
          <p className="h4-body2-medium font-secondary text-primary-blue-gem text-center leading-normal">
            Who's CapCons For?
          </p>
          <h2 className="h0-marketing-heading-bold font-primary hidden text-center leading-normal text-[#2E134D] lg:block">
            For those who lead with value
          </h2>
          <h2 className="font-primary block text-center text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
            For those who lead with value
          </h2>
          <p className="h3-body1-medium font-scondary hidden text-center leading-[24px] text-[#2E134D] lg:block">
            Circle powers meaningful spaces for people to gather, grow, and
            belong.
          </p>
          <p className="font-secondary block w-11/12 text-center text-[14px] leading-normal font-medium text-[#2E134D] lg:hidden">
            Circle powers meaningful spaces for people to gather, grow, and
            belong.
          </p>
        </div>

        <CustomButton
          onClick={handleStartNowClick}
          variant="secondary"
          className="font-secondary 3xl:h-[64px] 3xl:text-[20px] inline-flex h-[48px] w-fit rounded-[24px] px-[24px] py-[10px] text-[14px] leading-[28px] font-medium text-[#F5F5F5] lg:h-[54px] lg:rounded-[40px] lg:text-[16px] 2xl:text-[18px]"
        >
          Start your free trial
        </CustomButton>
      </div>

      <div className="px-4 lg:px-0">
        <Carousel
          className="w-full"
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
        >
          <CarouselContent className="-ml-2 gap-2 lg:-ml-6">
            {[...personas, ...personas].map((persona, i) => (
              <CarouselItem
                key={`${persona.id}-${i}`}
                className="basis-[40%] pl-2 sm:basis-[23%] md:basis-[20%] lg:mx-3 lg:basis-[336px]"
              >
                <div
                  className="relative h-[180px] w-[145px] rounded-[10.4px] bg-cover bg-center bg-no-repeat p-[16px] pb-[24px] lg:h-[464px] lg:w-[336px] lg:rounded-[24px] lg:p-[20px] lg:pb-[30px]"
                  style={{
                    backgroundImage: `url(${getImageUrl(persona.image)})`,
                  }}
                >
                  <div className="absolute bottom-0 left-0 m-[16px] flex flex-col gap-[5.21px] lg:m-[20px] lg:gap-3">
                    <Badge className="bg-primary-plum font-secondary rounded-[3.5px] px-[5.2px] py-[3.5px] text-[10px] leading-[8.677px] font-medium text-[#EBEBEB] lg:rounded-[8px] lg:px-[20px] lg:py-[10px] lg:text-[16px] lg:leading-[24px]">
                      {persona.badge}
                    </Badge>
                    {/* <span className="font-secondary text-[8px] leading-[16px] font-semibold text-black lg:text-[16px] lg:leading-[20px]">
                      {persona.name}
                    </span> */}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default WhosCapconsFor;
