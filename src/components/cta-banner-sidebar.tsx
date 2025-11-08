import React from 'react';

import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

import { Button } from './ui/button';
import { Input } from './ui/input';

const CtaBanner = () => {
  return (
    <div className="bg-primary-blue-gem flex h-auto w-fit flex-col items-start justify-between gap-6 rounded-3xl p-5 md:w-[380px]! lg:max-w-[500px] lg:w-fit 2xl:w-[500px]! lg:gap-4 lg:p-7 lg:h-[380px] xl:p-5 2xl:h-fit 2xl:p-7">
      <div className="w-full space-y-4 lg:space-y-5 xl:space-y-4 2xl:space-y-5">
        <h1 className="h1-heading-bold font-primary text-white">
          Receive the latest blogs straight to your inbox.
        </h1>

        <div className="w-full space-y-3">
          <Input
            placeholder="Enter your email"
            className="font-primary lg:font-secondary placeholder:text-[1.2rem] h-[42px] rounded-lg border border-[#A5A5A5] bg-white! px-4 py-4 font-medium text-black placeholder:font-medium placeholder:text-[#39089D] lg:h-[50px] lg:px-3 lg:py-3 xl:h-[38px] xl:px-2 xl:py-2 2xl:h-[60px] 2xl:px-4 2xl:py-4"
          />

          <Button
            variant="secondary"
            className="bg-secondary-lime font-secondary text-primary h3-body1-bold h-[42px] w-full rounded-[32px] px-[10px] py-[18px] lg:h-[48px] lg:px-[8px] lg:py-[14px] xl:h-[36px] xl:px-[6px] xl:py-[10px] 2xl:h-[56px] 2xl:px-[10px] 2xl:py-[18px]"
          >
            SUBSCRIBE
          </Button>
        </div>
      </div>

      <div className="w-full space-y-3 lg:space-y-3 xl:space-y-3 2xl:space-y-4">
        <h2 className="h3-body-regular text-white">Stay connected with us</h2>

        <div className="flex items-center gap-[12px] lg:gap-[15px] xl:gap-[12px] 2xl:gap-[15px]">
          <Image
            src={getImageUrl('marketing/blogs/social-instagram.svg')}
            alt="Instagram"
            width={20}
            height={20}
            className="3xl:h-[56px] 3xl:w-[56px] h-[36px] w-[36px] lg:h-[36px] lg:w-[36px] 2xl:h-[46px] 2xl:w-[46px]"
          />
          <Image
            src={getImageUrl('marketing/blogs/social-facebook.svg')}
            alt="Facebook"
            width={20}
            height={20}
            className="3xl:h-[56px] 3xl:w-[56px] h-[36px] w-[36px] lg:h-[36px] lg:w-[36px] 2xl:h-[46px] 2xl:w-[46px]"
          />
          <Image
            src={getImageUrl('marketing/blogs/social-linkedin.svg')}
            alt="LinkedIn"
            width={20}
            height={20}
            className="3xl:h-[56px] 3xl:w-[56px] h-[36px] w-[36px] lg:h-[36px] lg:w-[36px] 2xl:h-[46px] 2xl:w-[46px]"
          />
          <Image
            src={getImageUrl('marketing/blogs/social-x.svg')}
            alt="X (Twitter)"
            width={20}
            height={20}
            className="3xl:h-[56px] 3xl:w-[56px] h-[36px] w-[36px] lg:h-[36px] lg:w-[36px] 2xl:h-[46px] 2xl:w-[46px]"
          />
          <Image
            src={getImageUrl('marketing/blogs/social-youtube.svg')}
            alt="YouTube"
            width={20}
            height={20}
            className="3xl:h-[56px] 3xl:w-[56px] h-[36px] w-[36px] lg:h-[36px] lg:w-[36px] 2xl:h-[46px] 2xl:w-[46px]"
          />
          <Image
            src={getImageUrl('marketing/blogs/social-discord.svg')}
            alt="Discord"
            width={20}
            height={20}
            className="3xl:h-[56px] 3xl:w-[56px] h-[36px] w-[36px] lg:h-[36px] lg:w-[36px] 2xl:h-[46px] 2xl:w-[46px]"
          />
        </div>
      </div>
    </div>
  );
};

export default CtaBanner;
