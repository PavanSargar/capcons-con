'use client';

import React from 'react';

import Image from 'next/image';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

type Props = {};

const MagicReach = (props: Props) => {
  const handleLearnMoreClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.FEATURE.MAGIC_REACH_LEARN_MORE,
      button_text: 'Learn More',
      section: 'magic_reach',
      page: 'features',
    });
  };

  return (
    <div className="flex flex-col items-center justify-center py-[32px] lg:px-0 lg:pb-0 lg:pt-[60px]">
      <div className="flex flex-col px-[16px] items-center justify-center gap-[32px] lg:gap-[70px]">
        <Badge className="font-primary inline-flex rounded-[26px] border border-white bg-transparent px-[14px] py-[6px] text-[14px] lg:px-[18px] lg:py-[10px] lg:text-[18px]">
          Magic Reach
        </Badge>
        <div className="3xl:gap-[30px] flex flex-col items-center justify-center gap-[16px] lg:gap-[20px]">
          <h2 className="h0-marketing-heading-bold font-primary text-secondary-lime hidden text-center lg:block">
            The only platform with Magic to Reach your community
          </h2>
          <h2 className="h1-heading-bold font-primary text-secondary-lime text-center leading-[28px] lg:hidden">
            The only platform with Magic to Reach your community
          </h2>
          <span className="h2-subheading-bold font-primary 3xl:w-6/12 hidden w-full text-center leading-[24px] text-[#FBFBFB] lg:block lg:w-8/12 lg:leading-[30px]">
            People join contests not just to compete, but to connect. Magic
            Reach makes those connections effortless—an advanced technology that
            fosters engagement, collaboration, and excitement in every
            competition.
          </span>
          <span className="font-secondary block text-center text-[12px] leading-[16px] text-[#fff] lg:hidden">
            People join contests not just to compete, but to connect. Magic
            Reach makes those connections effortless—an advanced technology that
            fosters engagement, collaboration, and excitement in every
            competition.
          </span>
        </div>
      </div>

      <Button
        onClick={handleLearnMoreClick}
        variant="ghost"
        className="h3-body1-medium mt-[24px] hidden h-[36px] w-fit rounded-[40px] bg-[#C6F806] px-[40px] font-bold! text-[#483060] lg:mt-[30px]  lg:h-[46px] lg:w-[200px] 2xl:h-[52px] 2xl:w-[247px] lg:flex items-center justify-center"
      >
        Learn More
      </Button>
      <Button
        variant="ghost"
        className="h3-body1-medium mt-[24px] lg:hidden h-[34px] w-fit rounded-[18px] bg-[#C6F806] px-[16px] py-2 leading-[18px] block text-[#2E134D]"
      >
        Start Now
      </Button>

      <Image
        src={getImageUrl('marketing/feature/magic-reach-group.png')}
        alt="magic-reach-group"
        width={1000}
        height={611}
        className="mt-[20px] h-auto w-full object-contain lg:h-[500px]"
      />
    </div>
  );
};

export default MagicReach;
