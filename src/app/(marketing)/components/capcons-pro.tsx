import React from 'react';

import Image from 'next/image';

import { cn, getImageUrl } from '@/lib/utils';

type Props = {};

const CapconsPro = (props: Props) => {
  return (
    <div className="flex flex-col gap-[64px]">
      <div className="flex flex-col gap-3">
        <p className="h4-body2-medium font-secondary text-primary-blue-gem text-left leading-normal">
          Upgrade to CapCons Pro
        </p>
        <h2 className="h0-marketing-heading-bold font-primary hidden text-left leading-normal text-[#2E134D] lg:block">
          Pro Plans—Pros Who Want More
        </h2>
        <h2 className="font-primary block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
          Pro Plans—Pros Who Want More{' '}
        </h2>
        <p className="h3-body1-medium font-scondary text-left leading-[24px] text-[#2E134D]">
          Ready to scale? CapCons Pro unlocks advanced features
        </p>
      </div>
      <div className="hidden items-center gap-[12px] 2xl:gap-[16px] lg:flex lg:flex-row">
        <PlanCard
          description="Deeper analytics & member insights"
          image={getImageUrl('marketing/landing/pro-1.svg')}
        />
        <PlanCard
          description="Automated onboarding & content scheduling"
          image={getImageUrl('marketing/landing/pro-2.svg')}
          isAlternate
        />
        <PlanCard
          description="Multi-admin & role-based access"
          image={getImageUrl('marketing/landing/pro-3.svg')}
        />
        <PlanCard
          description="Courses, memberships & digital sales"
          image={getImageUrl('marketing/landing/pro-4.svg')}
          isAlternate
        />
        <PlanCard
          description="Live Stream scheduling & audience engagement"
          image={getImageUrl('marketing/landing/pro-5.svg')}
        />
      </div>

      <div className="grid grid-cols-2 gap-x-[24px] lg:hidden">
        <div className="flex flex-col gap-[12px]">
          <PlanCard
            description="Deeper analytics & member insights"
            image={getImageUrl('marketing/landing/pro-1.svg')}
          />
          <PlanCard
            description="Automated onboarding & content scheduling"
            image={getImageUrl('marketing/landing/pro-2.svg')}
            isAlternate
          />
          <PlanCard
            description="Multi-admin & role-based access"
            image={getImageUrl('marketing/landing/pro-3.svg')}
          />
        </div>

        <div className="flex flex-col gap-[12px] mt-[60px]">
          <PlanCard
            description="Courses, memberships & digital sales"
            image={getImageUrl('marketing/landing/pro-4.svg')}
            isAlternate
          />
          <PlanCard
            description="Live Stream scheduling & audience engagement"
            image={getImageUrl('marketing/landing/pro-5.svg')}
          />
        </div>
      </div>
    </div>
  );
};

export default CapconsPro;

interface PlanCardProps {
  description: string;
  image: string;
  isAlternate?: boolean;
}

const PlanCard = ({ description, image, isAlternate }: PlanCardProps) => {
  return (
    <div
      className={cn(
        'flex h-fit w-[164px] flex-col gap-[12px] lg:w-[240px] xl:w-[250px] 2xl:w-[290px]',
        isAlternate && ' lg:mt-[80px]'
      )}
    >
      <div className="3xl:w-[290px] flex h-[105px] w-[164px] items-center justify-center rounded-[16px] lg:border lg:border-[#A5A5A5] bg-[#F7F7F7] lg:h-[140px] lg:w-[180px] lg:px-[70px] lg:py-[30px] xl:h-[160px] xl:w-[200px] 2xl:h-[184px] 2xl:w-[250px] 2xl:px-[105px] 2xl:py-[52px]">
        <Image
          src={image}
          alt=""
          width={80}
          height={80}
          className="h-[45px] w-[45px] lg:h-[60px] lg:w-[60px] xl:h-[70px] xl:w-[70px] 2xl:h-[80px] 2xl:w-[80px]"
        />
      </div>
      <span className="text-primary-blue-gem font-primary text-[11px] leading-[16px] font-bold lg:text-[14px] lg:leading-[20px] xl:text-[16px] 2xl:text-[20px] 2xl:leading-[28px]">
        {description}
      </span>
    </div>
  );
};
