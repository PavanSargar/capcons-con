
import React from 'react';

import Image from 'next/image';

import CtaBannerHero from '@/components/cta-banner-hero';
import FadeInOnScroll from '@/components/fade-in-on-scroll';

import { getImageUrl } from '@/lib/utils';

import AboutHeader from './components/about-header';
import MediaCoverage from './components/media-coverage';
import OurTeam from './components/our-team';
import ReadOurMission from './components/read-our-mission';
import WhatsMostImportant from './components/whats-most-important';

interface AboutUsProps {}

const AboutUs = (props: AboutUsProps) => {
  return (
    <div className="-mt-[100px] mb-[100px] w-full lg:-mt-[110px] lg:mb-[150px] xl:mb-[200px]">
      <div className="relative">
        <AboutHeader />
        <div className="relative -top-20 z-30 rounded-t-[36px] bg-white min-[1920px]:mx-auto min-[1920px]:w-[1920px] lg:-top-24 xl:-top-30">
          <FadeInOnScroll delay={0}>
            <ReadOurMission />
          </FadeInOnScroll>
        </div>
      </div>
      <div className="relative flex flex-col gap-8 lg:gap-24 xl:gap-32">
        <FadeInOnScroll delay={0}>
          <WhatsMostImportant />
        </FadeInOnScroll>
        <FadeInOnScroll delay={0}>
          <OurTeam />
        </FadeInOnScroll>
        <div className="relative hidden w-full lg:block">
          <span className="absolute left-0">
            <Image
              src={getImageUrl('/marketing/about-us/vector-group-right.svg')}
              alt="banner-strip"
              width={416}
              height={513}
            />
          </span>
          <span className="absolute right-0">
            <Image
              src={getImageUrl('/marketing/about-us/vector-group-left.svg')}
              alt="banner-strip"
              width={275}
              height={548}
            />
          </span>
        </div>
        <FadeInOnScroll delay={0}>
          <MediaCoverage />
        </FadeInOnScroll>

        <FadeInOnScroll delay={0}>
          <div className="mx-4 lg:mx-[60px] xl:mx-[100px]">
            <CtaBannerHero />
          </div>
        </FadeInOnScroll>
      </div>
    </div>
  );
};

export default AboutUs;
