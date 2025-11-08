'use client';

import React from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { CustomButton } from '@/components/custom/custom-button';
import { Button } from '@/components/ui/button';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

interface ShopTogetherNowProps {}

const ShopTogetherNow = ({}: ShopTogetherNowProps) => {
  const router = useRouter();
  const handleShopTogetherNowClick = () => {
    router.push('/signup');
  };
  sendGTMEvent({
    event: GTM_EVENTS.NAVIGATION.LANDING_SHOP_TOGETHER_NOW_CLICK,
    cta_location: 'shop_together_now_section',
    cta_text: 'Shop Together Now',
  });
  return (
    <div className="3xl:px-[200px] flex h-fit items-center justify-between gap-[130px] bg-[#9ED8F1] px-[20px] py-[30px] lg:h-screen lg:px-[100px] lg:py-[66px] xl:px-[150px] 2xl:h-fit 2xl:px-[200px]">
      <Image
        height={785}
        width={709}
        src={getImageUrl('marketing/landing/shop-together.svg')}
        alt=""
        className="3xl:h-[785px] 3xl:w-[709px] hidden h-[400px] w-[350px] lg:block lg:h-[500px] lg:w-[450px] 2xl:h-[600px] 2xl:w-[550px]"
      />

      <div className="flex flex-col gap-[30px] lg:gap-[108px]">
        <div className="flex flex-col gap-[16px]">
          <p className="h4-body2-medium font-secondary text-primary-blue-gem text-left leading-normal">
            Social Commerce Tools
          </p>
          <h2 className="h0-marketing-heading-bold font-primary hidden w-11/12 leading-9 text-[#2E134D] lg:block">
            Buy what you love, share it with your circle.
          </h2>
          <h2 className="font-primary block w-11/12 text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
            Buy what you love, share it with your circle.
          </h2>
          <p className="h2-subheading-medium font-secondary hidden w-11/12 leading-[30px] text-[#2E134D] lg:block">
            Discover and shop products your friends love—because the best
            recommendations come from people you trust.
          </p>
          <p className="font-secondary block w-11/12 text-[14px] leading-normal font-medium text-[#2E134D] lg:hidden">
            Discover and shop products your friends love—because the best
            recommendations come from people you trust.
          </p>
        </div>

        <CustomButton
          onClick={handleShopTogetherNowClick}
          variant="secondary"
          className="font-secondary 3xl:h-[64px] 3xl:text-[20px] inline-flex h-[48px] w-fit rounded-[24px] px-[24px] py-[10px] text-[14px] leading-[28px] font-medium text-[#F5F5F5] lg:h-[54px] lg:rounded-[40px] lg:text-[16px] 2xl:text-[18px]"
        >
          Shop Together Now
        </CustomButton>
      </div>
    </div>
  );
};

export default ShopTogetherNow;
