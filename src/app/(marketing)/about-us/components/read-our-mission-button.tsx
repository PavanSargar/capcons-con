import React from 'react';

import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

type Props = {
  children?: React.ReactNode;
  onClick?: () => void;
};

const ReadOurMissionButton = ({
  children = 'Read Our Mission',
  onClick,
}: Props) => {
  return (
    <div className="relative inline-block">
      <Image
        src={getImageUrl('marketing/about-us/group-lines.svg')}
        alt="Group Lines"
        width={24}
        height={24}
        className="absolute -top-3 -left-3 z-20 lg:-top-4 lg:-left-4"
      />

      <div className="absolute top-0.5 left-0.5 flex h-[44px] w-[200px] lg:h-[73px] lg:w-[281px] lg:top-1 lg:left-1 shrink-0 items-center justify-center gap-[12.633px] rounded-[1263.286px] border-[3.79px] border-[#2E134D] bg-[#2E134D] px-[20px] py-[12px] lg:px-[29.056px] lg:py-[21.476px]" />

      <button
        onClick={onClick}
        className="font-primary relative z-10 flex h-[42px] w-[200px] lg:h-[69px] lg:w-[280px] shrink-0 items-center justify-center gap-[12.633px] rounded-[1263.286px] border-[3.79px] border-[#2E134D] bg-[#5B0EFA] px-[20px] py-[12px] lg:px-[29.056px] lg:py-[21.476px] text-[14px] font-semibold text-white transition-all duration-200 hover:translate-y-1 hover:transform active:translate-y-2 lg:text-[24px]"
      >
        {children}
      </button>
    </div>
  );
};

export default ReadOurMissionButton;
