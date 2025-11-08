'use client';

import React from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { CustomButton } from '@/components/custom';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

interface WhyCirclesProps {}

const WhyCircles = (props: WhyCirclesProps) => {
  const router = useRouter();
  const handleFeatureClick = () => {
    router.push('/feature');
    sendGTMEvent({
      event: GTM_EVENTS.NAVIGATION.LANDING_VIEW_FEATURE,
      cta_location: 'why_circles_section',
      cta_text: 'View Feature',
    });
  };
  return (
    <div className="3xl:gap-[64px] flex flex-col lg:gap-[54px]">
      <div className="flex flex-col gap-3">
        <p className="h4-body2-medium font-secondary text-primary-blue-gem text-left leading-normal lg:text-center">
          Why Circles?
        </p>
        <h2 className="h0-marketing-heading-bold font-primary hidden text-left leading-normal text-[#2E134D] lg:block lg:text-center">
          Circles Are Your Digital Headquarters
        </h2>
        <h2 className="font-primary block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
          Circles Are Your Digital Headquarters
        </h2>
        <p className="h3-body1-medium font-scondary text-left leading-[24px] text-[#2E134D] lg:text-center">
          Whether you're building a fan club, learning cohort, or brand
          community, Circles let you:
        </p>
        <p className="font-secondary block text-center text-[12px] leading-normal font-medium text-white lg:hidden">
          Whether you're building a fan club, learning cohort, or brand
          community, Circles let you:
        </p>
      </div>
      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-6">
        <WhyCirclesCard
          title="Monetization"
          description="Customize visuals, rules, and memberships"
          image={getImageUrl('marketing/landing/monetization-1.gif')}
          imgClassName=" w-[250px]! m-0! object-cover! pr-14! md:p-0! lg:p-0! lg:object-contain! lg:ps-[-10rem]! lg:w-[330px]! xl:w-[380px]! xl:-ms-[50px]! lg:-ms-[60px]! 2xl:-ms-[50px]! 3xl:w-[450px]!"
        />
        <WhyCirclesCard
          title="Access"
          description="Customize visuals, rules, and memberships"
          image={getImageUrl('marketing/landing/access-1.gif')}
          imgClassName="lg:w-[210px]! xl:w-[230px]! w-[160px]! -ms-[0px]! lg:-ms-[40px]  xl:-ms-[90px]! 2xl:-ms-[50px]! 3xl:w-[250px]!"
        />
        <WhyCirclesCard
          title="Engagement"
          description="Customize visuals, rules, and memberships"
          image={getImageUrl('marketing/landing/engagement.gif')}
        />
        <WhyCirclesCard
          title="Customization"
          description="Customize visuals, rules, and memberships"
          image={getImageUrl('marketing/landing/landing-customise.gif')}
          imgClassName=" 2xl:w-[220px] xl:w-[200px]! lg:w-[180px] ms-[30px]! lg:-ms-[90px]! 2xl:-ms-[50px]! 3xl:w-[220px]!"
        />
      </div>
      <div className="mt-[16px] flex items-center justify-center lg:mt-[22px]">
        <CustomButton
          onClick={handleFeatureClick}
          variant="secondary"
          className="font-secondary 3xl:h-[64px] 3xl:text-[20px] inline-flex h-[48px] w-fit rounded-[24px] px-[24px] py-[10px] text-[14px] leading-[28px] font-medium text-[#F5F5F5] lg:h-[54px] lg:rounded-[40px] lg:text-[16px] 2xl:text-[18px]"
        >
          View Features
        </CustomButton>
      </div>
    </div>
  );
};

export default WhyCircles;

interface WhyCirclesCardProps {
  title: string;
  description: string;
  image: string;
  imgClassName?: string;
}

export const WhyCirclesCard = ({
  title,
  description,
  image,
  imgClassName,
}: WhyCirclesCardProps) => {
  return (
    <div className="relative flex h-[206px] w-full items-center justify-between overflow-hidden rounded-[16px] bg-[#E2D9ED] px-[22px] py-[18px] lg:h-[350px] lg:w-full lg:px-[46px] lg:py-[38px] xl:h-[400px] xl:w-full 2xl:h-[430px] 2xl:w-full">
      <div className="flex max-w-[303px] flex-col gap-1 lg:gap-2">
        <h3 className="font-primary text-[14px] leading-[17px] font-bold text-nowrap text-[#2E134D] lg:text-[24px] xl:text-[26px] 2xl:text-[28px] 2xl:leading-[36px]">
          {title}
        </h3>
        <span className="font-secondary 4xl:max-w-[303px] 3xl:text-[20px] 4xl:text-[24px] w-[150px] text-[12px] leading-normal font-medium text-[#2E134D] lg:w-[250px] lg:text-[18px] 2xl:w-[260px]">
          {description}
        </span>
      </div>

      <Image
        alt=""
        src={image}
        width={100}
        height={100}
        className={`-ms-[50px] h-full w-full object-contain lg:-ms-[100px] ${imgClassName}`}
        unoptimized
      />
    </div>
  );
};
