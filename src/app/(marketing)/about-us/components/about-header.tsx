import React from 'react';

import { getImageUrl } from '@/lib/utils';

type Props = {};

const AboutHeader = (props: Props) => {
  return (
    <div
      className="relative h-svh w-full overflow-hidden bg-[#160A2D] bg-cover bg-center bg-no-repeat lg:h-[calc(100vh+120px)]"
      style={{
        backgroundImage: `url(${getImageUrl('marketing/about-us/about-us-bg.svg')})`,
      }}
    >
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white">
        <div className="px-6 text-center">
          <div className="mb-6 inline-flex items-center justify-center gap-2.5 rounded-[70px] bg-gray-500/27 px-6 py-2">
            <h2 className="font-primary hidden text-center text-[14px] leading-[18px] font-bold text-white lg:block lg:text-2xl">
              Our Vision
            </h2>
            <h2 className="font-primary h3-body1-medium block text-center leading-[18px] font-bold text-white lg:hidden">
              Our Vision
            </h2>
          </div>

          <h1 className="font-primary h0-marketing-heading-bold hidden text-center text-[20px] leading-[24px] font-bold text-white lg:block lg:leading-normal">
            "To inspire and empower{' '}
            <span className="text-secondary-lime">creators</span>,{' '}
            <span className="text-secondary-lime">entrepreneurs</span>,<br />
            and <span className="text-secondary-lime">storytellers</span> as the
            world's largest incubator
            <br />
            and accelerator of impactful ideas."
          </h1>
          <h1 className="font-primary h1-heading-bold block text-center leading-[28px] font-bold text-white lg:hidden">
            "To inspire and empower{' '}
            <span className="text-secondary-lime">creators</span>,{' '}
            <span className="text-secondary-lime">entrepreneurs</span>,<br />
            and <span className="text-secondary-lime">storytellers</span> as the
            world's largest incubator
            <br />
            and accelerator of impactful ideas."
          </h1>
        </div>
      </div>
    </div>
  );
};

export default AboutHeader;
