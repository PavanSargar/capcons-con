import React from 'react';

import Image from 'next/image';

import { cn, getImageUrl } from '@/lib/utils';

type Props = {};

const WhyNow = (props: Props) => {
  return (
    <div className="mb-[100px] flex flex-col gap-[32px] lg:gap-[54px] 3xl:gap-[64px]">
      <div className="flex flex-col gap-1 lg:gap-3">
        <p className="h4-body2-medium font-secondary text-primary-blue-gem text-left leading-normal">
          Why Now?
        </p>
        <h2 className="h0-marketing-heading-bold font-primary hidden text-left leading-[48px] text-[#2E134D] lg:block">
          The Algorithm Isn't Your Friend. <span className='block h-0!'></span>
          Your Audience Is.
        </h2>
        <h2 className="font-primary block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
          The Algorithm Isn't Your Friend. Your Audience Is.
        </h2>
      </div>

      <div className="flex flex-col items-center gap-6 lg:flex-row">
        <WhyNowCard
          description="CapCons gives you the keys to a space where you own everything — from member data to monetization."
          image={getImageUrl('marketing/landing/why-now-3.png')}
          bgClassName="bg-[#7F1BCE54]"
          imgClassName='mb-[2rem]'
        />
        <WhyNowCard
          description="Say goodbye to follower fatigue. Say hello to your forever community."
          image={getImageUrl('marketing/landing/why-now-4.png')}
          bgClassName="bg-[#3F83F86B]"
          imgClassName='3xl:w-[558px]! lg:w-[360px]!  xl:w-[430px]! m-[20px] lg:m-[45px] mb-0! lg:absolute lg:bottom-0'
        />
      </div>
    </div>
  );
};

export default WhyNow;

export const WhyNowCard = ({
  description,
  image,
  bgClassName,
  imgClassName,
}: {
  description: string;
  image: string;
  bgClassName: string;
  imgClassName?: string;
}) => {
  return (
    <div className="3xl:h-[600px] 3xl:w-full relative h-fit w-full rounded-[20px]  lg:h-[400px] lg:w-full xl:h-[500px] xl:w-full">
      <div className="p-[28px] bg-[#F7F7F7] rounded-t-[20px]">
        <span className="font-secondary 4xl:text-[24px] 3xl:text-[20px] text-[16px] font-medium text-[#2E134D] lg:text-[14px] xl:text-[16px] 2xl:text-[18px]">
          {description}
        </span>
      </div>

      <div
        className={cn(
          'flex h-full w-full relative items-center justify-center rounded-b-[20px] p-[20px] lg:p-[45px] pb-0!',
          bgClassName
        )}
      >
        <Image
          alt=""
          src={image}
          width={558}
          height={547}
          className={cn(
            'w-full object-contain lg:h-fit lg:w-[558px]',
            imgClassName
          )}
        />
      </div>
    </div>
  );
};
