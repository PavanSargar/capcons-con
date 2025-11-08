'use client';

import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

export default function CtaBannerHero() {
  const [email, setEmail] = useState('');

  const handleRegisterClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.CTA.BANNER_REGISTER,
      cta_location: 'banner_hero',
      cta_text: 'Register',
      email_provided: email.length > 0,
      email_value: email,
    });
  };

  return (
    <div
      style={{
        backgroundImage: `url(${getImageUrl('marketing/cta-bg.svg')})`,
      }}
      className="relative flex min-h-[165px] w-full flex-col items-center justify-center gap-8 overflow-hidden rounded-[9.75px] bg-cover bg-center bg-no-repeat p-6 md:min-h-[368px] md:p-12 lg:min-h-[368px] lg:rounded-[40px] lg:p-20"
    >
      <div className="flex flex-col items-center gap-1 text-center">
        <h2 className="font-secondary lg:font-primary h-marketing-display-header-bold mb-[9px] hidden text-white lg:block">
          Ready to get started?
        </h2>
        <h2 className="font-secondary lg:font-primary h3-body1-medium mb-[9px] block leading-[16px] text-white lg:hidden">
          Ready to get started?
        </h2>
        <p className="font-secondary h3-body-regular hidden text-center leading-relaxed text-white/90 lg:block lg:w-8/12">
          Register with CapCons to be the first to know all about what is
          happening and get executive access to all circles before others!
        </p>
        <p className="font-secondary h4-body2-regular block text-center leading-relaxed text-white/90 lg:hidden lg:w-8/12">
          Register with CapCons to be the first to know all about what is
          happening and get executive access to all circles before others!
        </p>
      </div>

      <div className="flex w-full max-w-lg flex-col items-center justify-center gap-4">
        <div className="flex h-[50px] w-full gap-1 rounded-full bg-white p-1 lg:h-[60px] lg:w-[650px] xl:w-[700px] 2xl:w-[940px]">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email Address"
            className="font-secondary placeholder:font-secondary lg:font-regular! placeholder:text-primary-blue-gem! 2xl:placeholder:text-primary text-primary h-full flex-1 rounded-full border-0 bg-transparent px-[16px] py-[8px] text-[14px] font-medium! placeholder:text-[14px] focus-visible:ring-0 focus-visible:ring-offset-0 lg:px-6 2xl:text-[20px] 2xl:placeholder:text-[20px]"
          />
          <Button
            onClick={handleRegisterClick}
            className="bg-primary-blue-gem font-primary hover:bg-primary-blue-gem/90 h2-subheading-bold mt-[0.5px] hidden h-[42px] w-fit items-center justify-center rounded-full px-[16px] py-[8px] text-white transition-all duration-200 lg:flex lg:h-[50px] lg:px-8"
          >
            Register
          </Button>
          <Button
            onClick={handleRegisterClick}
            className="bg-primary-blue-gem font-secondary lg:font-primary hover:bg-primary-blue-gem/90 h3-body1-medium flex h-[42px] w-fit items-center justify-center rounded-full px-[16px] py-[8px] text-white transition-all duration-200 lg:hidden lg:px-8 lg:py-[16px]"
          >
            Register
          </Button>
        </div>
      </div>

      {/* ellipses */}
      {/* <Image
        src={getImageUrl('marketing/landing/cta-ellipses-right.svg')}
        alt="cta-banner-hero-ellipse"
        width={730}
        height={730}
        className="absolute bottom-0 lg:right-[-100px] lg:h-[400px] lg:w-[400px] xl:right-[-150px] xl:h-[500px] xl:w-[500px] 2xl:right-[-200px] 2xl:h-[730px] 2xl:w-[730px]"
      />
      <Image
        src={getImageUrl('marketing/landing/cta-ellipses-left.svg')}
        alt="cta-banner-hero-ellipse"
        width={730}
        height={730}
        className="absolute left-0 lg:left-[-100px] lg:h-[400px] lg:w-[400px] xl:left-[-150px] xl:h-[500px] xl:w-[500px] 2xl:left-[-200px] 2xl:h-[730px] 2xl:w-[730px]"
      /> */}
    </div>
  );
}
