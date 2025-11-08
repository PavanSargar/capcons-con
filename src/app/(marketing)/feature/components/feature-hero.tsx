'use client';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

type Props = {};

const FeatureHero = (props: Props) => {
  const router = useRouter();
  // Handle CTA button clicks
  const handleStartNowClick = () => {
    router.push('/signup');
    sendGTMEvent({
      event: GTM_EVENTS.FEATURE.HERO_START_NOW,
      button_text: 'Start Now',
      section: 'feature_hero',
      page: 'features',
    });
  };

  return (
    <div className="flex h-fit flex-col gap-[36px] lg:mt-[100px] lg:gap-0">
      <div className="flex flex-col items-center justify-center gap-[16px] lg:gap-[33px] 2xl:gap-[55px]">
        <div className="flex flex-col gap-[16px] lg:gap-[33px]">
          {/* Desktop title */}
          <h1 className="font-primary hidden text-center font-bold text-white lg:block lg:text-[40px] lg:leading-12 xl:text-[50px] 2xl:text-[60px] 2xl:leading-16">
            Features to build, connect, and <br />
            grow your community
          </h1>
          {/* Mobile title */}
          <h1 className="font-primary h1-heading-bold block text-center leading-[28px] font-bold text-white lg:hidden">
            Features to build, connect, and grow your community
          </h1>

          {/* Desktop description */}
          <p className="h3-subheading-bold font-secondary hidden text-center leading-normal font-medium text-white lg:block">
            Strengthen connections, drive engagement, and grow a thriving
            community. Reach your audience, foster loyalty, and monetize—free
            from ads and algorithms.
          </p>
          {/* Mobile description */}
          <p className="font-secondary block text-center text-[12px] leading-normal font-medium text-white lg:hidden">
            Strengthen connections, drive engagement, and grow a thriving
            community. Reach your audience, foster loyalty, and monetize—free
            from ads and algorithms.
          </p>
        </div>

        {/* Desktop button */}

        <Button
          onClick={handleStartNowClick}
          className="bg-secondary-lime hover:bg-secondary-lime/90 shadow-button h3-body1-bold hidden items-center justify-center rounded-[30px] px-[18px] py-[12px] text-[#483060] transition-colors lg:inline-flex lg:h-[34px] lg:w-[160px] xl:h-[46px] xl:px-[14px] xl:py-[10px] 2xl:h-[54px] 2xl:w-[247px] 2xl:px-[18px] 2xl:py-[12px]"
        >
          Start Now
        </Button>
        {/* Mobile button */}
        <Button
          onClick={handleStartNowClick}
          className="bg-secondary-lime hover:bg-secondary-lime/90 shadow-button h3-body1-medium inline-flex h-[34px] w-fit items-center justify-center rounded-[18px] px-[16px] py-[8px] text-[#483060] transition-colors lg:hidden xl:h-[46px] xl:px-[14px] xl:py-[10px] 2xl:h-[54px] 2xl:px-[18px] 2xl:py-[12px]"
        >
          Start Now
        </Button>
      </div>

      <div className="mt-4 mb-[-134px] flex w-full items-center justify-center lg:mt-0">
        <Image
          className="hidden h-auto w-full object-contain lg:block lg:h-[500px] xl:h-[550px] 2xl:h-[692px]"
          src={getImageUrl('/marketing/feature/feature-hero.svg')}
          alt="feature-hero-image"
          width={1000}
          height={629}
        />
        <div className="relative block lg:hidden">
          <div className="relative rounded-lg bg-gray-100 shadow-xl">
            <div className="relative rounded-lg bg-black px-1 pt-3 pb-1">
              <div className="absolute top-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-gray-600"></div>

              <div className="relative overflow-hidden rounded-md bg-white">
                <Image
                  className="block h-[129px] w-[279px] object-contain lg:hidden"
                  src={getImageUrl(
                    '/marketing/feature/feature-banner-mobile-2.png'
                  )}
                  alt="feature-hero-image"
                  width={279}
                  height={129}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureHero;
