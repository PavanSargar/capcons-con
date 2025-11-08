import React from 'react';

import Image from 'next/image';

import { Badge } from '@/components/ui/badge';

import { getImageUrl } from '@/lib/utils';

type Props = {};

const Circles = (props: Props) => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-[24px] lg:gap-[28px]">
        <Badge className="font-primary h3-body1-medium inline-flex rounded-[26px] border border-[#6E40A3] bg-transparent px-[18px] py-[10px] leading-[24px] font-medium! text-[#6E40A3]">
          Circles
        </Badge>
        <div className="flex flex-col items-center justify-center gap-[16px] lg:gap-[30px]">
          <h2 className="h0-marketing-heading-bold font-primary text-primary-blue-gem hidden text-center lg:block">
            Your Inner Community Hub
          </h2>
          <h2 className="font-primary text-center text-[20px] leading-[28px] font-bold text-[#39089D] lg:hidden">
            Your Inner Community Hub
          </h2>
          <span className="h2-subheading-bold font-primary hidden w-full text-center leading-[24px] text-[#2E134D] lg:block lg:w-10/12 lg:leading-[30px]">
            Circles on CapCons are focused spaces where members connect,
            collaborate, and grow together. Whether for exclusive discussions,
            niche interests, or VIP groups, Circles offer a tight-knit
            experience within your larger community—free from distractions and
            algorithms.
          </span>
          <span className="font-primary mb-[16px] text-center text-[12px] leading-[16px] text-[#2E134D] lg:hidden">
            Circles on CapCons are focused spaces where members connect,
            collaborate, and grow together. Whether for exclusive discussions,
            niche interests, or VIP groups, Circles offer a tight-knit
            experience within your larger community—free from distractions and
            algorithms.
          </span>

          <Image
            src={getImageUrl('marketing/feature/circles-banner-img-2.png')}
            alt="Circles"
            width={1000}
            height={535}
            className="block h-full w-full object-contain lg:hidden"
          />
          <Image
            src={getImageUrl('marketing/feature/circles-banner-img.png')}
            alt="Circles"
            width={1000}
            height={535}
            className="hidden h-[535px] w-full object-contain lg:block"
          />
        </div>
      </div>
    </div>
  );
};

export default Circles;
