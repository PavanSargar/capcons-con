import { getImageUrl } from '@/lib';

import React from 'react';

type Props = {};

const CareerHeader = (props: Props) => {
  return (
    <div
      style={{
        backgroundImage: `url(${getImageUrl('marketing/career/career-banner.svg')})`,
      }}
      className="bg-primary-blue-gem flex h-[30svh] w-full flex-col items-center justify-center gap-[12px] bg-cover bg-center bg-no-repeat py-[30px] lg:h-[70svh] lg:gap-[20px] lg:py-[50px] 2xl:gap-[26px]"
    >
      <h2 className="font-primary text-secondary-lime h0-marketing-heading-bold hidden text-center lg:block lg:leading-normal">
        Join Our Team
      </h2>
      <h2 className="font-primary text-secondary-lime h1-heading-bold text-center lg:hidden lg:leading-normal">
        Join Our Team
      </h2>
      <span className="font-primary h1-heading-medium hidden w-6/12 text-center text-[14px] font-medium text-[#F5F5F5] lg:block lg:text-center lg:leading-normal">
        We're always looking for vibrant, energetic people who love to create
        and innovate. <br /> Be it through their code, words or vision.
      </span>
      <span className="h3-body1-medium block w-10/12 text-center leading-[18px] text-[#F5F5F5] lg:hidden">
        We're always looking for vibrant, energetic people who love to create
        and innovate. Be it through their code, words or vision.
      </span>
    </div>
  );
};

export default CareerHeader;
