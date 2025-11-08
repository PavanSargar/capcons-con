import React from 'react';

import Image from 'next/image';

import { CustomButton } from '@/components/custom';

import { getImageUrl } from '@/lib/utils';

type Props = {};

const PricingHero = (props: Props) => {
  return (
    <div
      className="relative mt-[-70px] flex h-[55svh] w-full items-center overflow-hidden bg-[#160A2D] bg-cover bg-center bg-no-repeat px-[16px] lg:mt-[-100px] lg:h-[calc(100vh+120px)] lg:px-[100px] xl:px-[120px] 2xl:mt-[-110px] 2xl:px-[200px]"
      style={{
        backgroundImage: `url(${getImageUrl('marketing/pricing/bg.svg')})`,
      }}
    >
      <div className="flex w-full items-center justify-center ">
        <div className="flex flex-col gap-8 text-center lg:text-left">
          <div className="flex flex-col gap-4 lg:gap-1">
            <h1 className="3xl:text-[56px] font-primary  text-center text-[20px] leading-normal font-bold text-white lg:text-[44px] 2xl:text-[54px]">
              From Startup to Enterprise.
            </h1>
            <p className="font-secondary text-center text-dark-text-1 text-[12px] lg:text-lg lg:font-medium">
              Perfectly tailored for every stage of your growth. <br /> Get
              Started today, no credit card needed.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <CustomButton
              variant="primary"
              className="shadow-button font-secondary hidden text-[20px] font-semibold lg:block"
            >
              Start Free Trial
            </CustomButton>
            <CustomButton
              variant="primary"
              className="shadow-button font-secondary h3-body1-medium inline-flex lg:hidden"
            >
              Start Free Trial
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingHero;
