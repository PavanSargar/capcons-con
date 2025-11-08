import React from 'react';

import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

type Props = {};

const FeaturesSection = (props: Props) => {


  return (
    <div className="relative z-20 grid h-fit grid-cols-1 gap-[24px] lg:grid-cols-2 lg:gap-[46px]">
      <div className="relative items-stretch flex flex-col rounded-[20px] bg-[#F7F7F7]">
        <div className="flex flex-col gap-[16px] p-[20px] lg:gap-[20px] lg:p-[28px] xl:gap-[24px] 2xl:gap-[32px]">
          <span className="font-secondary 4xl:text-[40px] 4xl:leading-[48px] text-[20px] leading-[28px] font-bold text-[#2E134D] 2xl:text-[28px] lg:text-[24px] lg:leading-8">
            Build, Engage & Thrive on one Platform
          </span>
          <span className="h3-body1-medium hidden leading-[24px] lg:block">
            Host courses, events, and livestreams, expand with Magic Reach, and
            spark real conversations with interactive tools—all for authentic
            engagement, free from ads and algorithms.
          </span>
          <span className="text-[16px] opacity-[0.8] lg:hidden text-[#333] leading-[20px]  block">
            Host courses, events, and livestreams, expand with Magic Reach, and
            spark real conversations with interactive tools—all for authentic
            engagement, free from ads and algorithms.
          </span>
        </div>
        <div className="w-full flex-1 overflow-hidden rounded-b-[20px] bg-[#7F1BCE54]">
          <Image
            alt=""
            src={getImageUrl('/marketing/feature/feature-1.png')}
            width={857}
            height={742}
            className="h-full w-full rounded-b-[20px]"
          />
        </div>
      </div>

      <div className="relative flex flex-col justify-between items-stretch rounded-[20px] bg-[#F7F7F7] 2xl:h-[742px]">
        <div className="flex flex-col gap-[16px] p-[20px] lg:gap-[20px] lg:p-[28px] xl:gap-[24px] 2xl:gap-[32px]">
          <span className="font-secondary 4xl:text-[40px] 4xl:leading-[48px] text-[20px] leading-[28px] font-bold text-[#2E134D] 2xl:text-[28px] lg:text-[24px] lg:leading-8">
            Build Your Community, Own Your Space
          </span>
          <span className="h3-body1-medium hidden leading-[24px] lg:block">
            Create, engage, and grow without algorithms or restrictions. Own
            your space, connect directly, and shape your community on your
            terms.
          </span>
          <span className="text-[16px] opacity-[0.8] lg:hidden text-[#333] leading-[20px] block">
            Create, engage, and grow without algorithms or restrictions. Own
            your space, connect directly, and shape your community on your
            terms.
          </span>
        </div>
        <div className="w-full flex-1 rounded-b-[20px] bg-[#3F83F86B]">
          <Image
            alt=""
            src={getImageUrl('/marketing/feature/feature-3.png')}
            width={857}
            height={742}
            className="h-full w-full rounded-b-[20px]"
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
