import React from 'react';

import { Eye, Heart } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { Share } from '@/assets/icons';

type Props = {};

const InterestedCardComponent = (props: Props) => {
  return (
    <div className="flex flex-col items-center justify-between gap-[8px] rounded-[36px] bg-[#F6F6F6] p-[16px] lg:flex-row lg:px-[28px] lg:py-[20px] xl:px-[32px] xl:py-[22px] 2xl:px-[36px] 2xl:py-[24px]">
      <div className="flex flex-col gap-[16px] lg:gap-[18px] xl:gap-[20px] 2xl:gap-[22px]">
        {/* Mobile heading */}
        <p className="h3-body1-bold block leading-[18px]  lg:hidden">
          Click on Interested to stay updated about this event.
        </p>
        {/* Desktop heading */}
        <p className="h2-subheading-bold hidden text-nowrap lg:block">
          Click on Interested to stay updated about this event.
        </p>

        <div className="flex items-center gap-[16px] lg:gap-[12px]! xl:gap-[32px] 2xl:gap-[36px]">
          <span className="flex flex-row-reverse items-center gap-[4px] border-r border-[#D1D5DB] pr-[36px] lg:flex-row lg:gap-[12px] lg:pr-[28px] xl:gap-[14px] xl:pr-[30px] 2xl:gap-[16px] 2xl:pr-[36px]">
            {/* Mobile share text */}
            <span className="h3-body1-medium block leading-[18px] text-nowrap text-[#2E134D] lg:hidden">
              Share event
            </span>
            {/* Desktop share text */}
            <span className="h3-body1-regular hidden text-nowrap text-[#A5A5A5] lg:block">
              Share this event
            </span>
            <Share
              color="#A5A5A5"
              className="h-6 w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 2xl:h-9 2xl:w-9"
            />
          </span>

          <span className="flex items-center gap-[4px] border-r border-[#D1D5DB] pr-[36px] lg:gap-[12px] lg:pr-[28px] xl:gap-[14px] xl:pr-[30px] 2xl:gap-[16px] 2xl:pr-[36px]">
            <Eye
              color="#A5A5A5"
              className="h-6 w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 2xl:h-9 2xl:w-9"
            />
            <span className="h3-body1-bold text-[#2E134D] lg:text-[#A5A5A5]">
              830
            </span>
          </span>

          <span className="flex items-center gap-[4px] lg:gap-[12px] xl:gap-[14px] 2xl:gap-[16px]">
            <Heart
              color="#FF9C00"
              className="h-6 w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 2xl:h-9 2xl:w-9"
            />
            <span className="h3-body1-bold text-[#2E134D] lg:text-[#A5A5A5]">
              830
            </span>
          </span>

          {/* Desktop "People have shown interest" text */}
          {/* <span className="font-tertiary lg:text-[12px] xl:text-[16px] 2xl:text-[20px] hidden text-[#A5A5A5] lg:block">
            People have shown interest recently
          </span> */}
        </div>
      </div>

      {/* Mobile "People have shown interest" text */}
      <div className="flex w-full items-center justify-start self-start lg:hidden">
        <span className="h3-body1-medium text-left leading-[18px] text-[#A5A5A5]">
          People have shown interest recently
        </span>
      </div>

      <Button
        variant="ghost"
        className="bg-secondary-lime h3-body1-medium flex h-[30px] w-full items-center gap-2 rounded-[8px] px-[16px] py-[6px] shadow-xs lg:h-[40px] lg:w-fit lg:rounded-[36px] lg:px-[16px] lg:py-[10px] xl:h-[44px] xl:rounded-[40px] xl:px-[18px] xl:py-[11px] 2xl:h-[48px] 2xl:rounded-[43px] 2xl:px-[18px] 2xl:py-[12px]"
      >
        Interested
      </Button>
    </div>
  );
};

export default InterestedCardComponent;
