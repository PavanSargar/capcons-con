import React from 'react';

import CtaBannerHero from '@/components/cta-banner-hero';
import FadeInOnScroll from '@/components/fade-in-on-scroll';

import ChooseFreePlan from './components/choose-free-plan';
import CustomPricing from './components/custom-pricing';
import PricingFaqs from './components/pricing-faqs';
import PricingHero from './components/pricing-hero';
import ShowPlanFeature from './components/show-plan-feature';

type Props = {};

const Pricing = (props: Props) => {
  return (
    <div className="w-full">
      <PricingHero />
      <div className="relative -top-20 z-30 rounded-t-[36px] bg-white min-[1920px]:mx-auto min-[1920px]:w-[1920px] lg:-top-24 xl:-top-30">
        <div className="flex flex-col gap-[30px] px-[16px] pt-[50px] pb-0 lg:gap-[100px] lg:px-[80px] xl:px-[100px] 2xl:px-[150px] 2xl:py-[100px]">
          <FadeInOnScroll delay={0}>
            <ChooseFreePlan />
          </FadeInOnScroll>
          <FadeInOnScroll delay={200}>
            <ShowPlanFeature />
          </FadeInOnScroll>
          <FadeInOnScroll delay={300}>
            <CustomPricing />
          </FadeInOnScroll>
          <FadeInOnScroll delay={400}>
            <PricingFaqs />
          </FadeInOnScroll>
          <FadeInOnScroll delay={0}>
            <CtaBannerHero />
          </FadeInOnScroll>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
