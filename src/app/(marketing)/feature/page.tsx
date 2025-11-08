import React from 'react';

import dynamic from 'next/dynamic';

const CtaBannerHero = dynamic(() => import('@/components/cta-banner-hero'));

const FadeInOnScroll = dynamic(() => import('@/components/fade-in-on-scroll'));

const ReadBlogs = dynamic(() => import('../components/read-blogs'));

const Circles = dynamic(() => import('./components/circles'));

const ConnectWithOthers = dynamic(
  () => import('./components/connect-with-others')
);

const FeatureHero = dynamic(() => import('./components/feature-hero'));

const FeaturesGrid = dynamic(() => import('./components/features-grid'));

const FeaturesSection = dynamic(() => import('./components/features-section'));

const MagicReach = dynamic(() => import('./components/magic-reach'));

const Monetization = dynamic(() => import('./components/monetization'));

type Props = {};

const Feature = (props: Props) => {
  return (
    <div className="bg-primary-blue-gem mb-[-1px]">
      <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
        <div className="relative z-10 mt-[-100px] overflow-hidden">
          <div className="mt-[150px] mb-[150px] h-fit w-full px-[16px] py-[20px] md:py-[50px] lg:mt-0 lg:mb-0 lg:h-fit lg:flex-none lg:px-[100px] xl:px-[120px] 2xl:px-[150px]">
            <FeatureHero />
          </div>
        </div>
      </div>

      <div className="relative z-40 mt-[-60px] h-fit w-full rounded-[36px] bg-white lg:z-30 lg:rounded-[100px]">
        {/* <div className="flex w-full flex-col gap-[50px] min-[1920px]:mx-auto min-[1920px]:w-[1920px] lg:hidden">
          <CommunityPlatformMobile />
          <FeaturesMobile />
          <TestimonialsMobile />
        </div> */}
        <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
          <div className="flex flex-col gap-[50px] px-[16px] py-[50px] lg:gap-[100px] lg:px-[100px] xl:px-[120px] 2xl:px-[200px] 2xl:py-[100px]">
            <FadeInOnScroll delay={0}>
              <FeaturesSection />
            </FadeInOnScroll>
          </div>
        </div>

        <div className="bg-primary-blue-gem">
          <FadeInOnScroll delay={0}>
            <MagicReach />
          </FadeInOnScroll>
        </div>

        <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
          <div className="flex flex-col gap-[50px] px-[16px] py-[50px] lg:gap-[100px] lg:px-[100px] xl:px-[120px] 2xl:px-[200px] 2xl:py-[100px]">
            <FadeInOnScroll delay={0}>
              <ConnectWithOthers />
            </FadeInOnScroll>
            <FadeInOnScroll delay={200}>
              <Circles />
            </FadeInOnScroll>
            <FadeInOnScroll delay={400}>
              <FeaturesGrid />
            </FadeInOnScroll>
            <FadeInOnScroll delay={600}>
              <Monetization />
            </FadeInOnScroll>

            <div className="flex flex-col gap-[50px] lg:hidden">
              <FadeInOnScroll delay={0}>
                <CtaBannerHero />
              </FadeInOnScroll>
              <FadeInOnScroll delay={200}>
                <ReadBlogs />
              </FadeInOnScroll>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feature;
