import dynamic from 'next/dynamic';
import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

const CtaBannerHero = dynamic(() => import('@/components/cta-banner-hero'));
const FadeInOnScroll = dynamic(() => import('@/components/fade-in-on-scroll'));

const CapconsPro = dynamic(() => import('./components/capcons-pro'));
const Hero = dynamic(() => import('./components/hero'));
const ReadBlogs = dynamic(() => import('./components/read-blogs'));
const ShopTogetherNow = dynamic(() => import('./components/shop-together-now'));
const SocialCommerceTools = dynamic(
  () => import('./components/social-commerce-tools')
);
const WhatIsCapcons = dynamic(() => import('./components/what-is-capcons'));
const WhosCapconsFor = dynamic(() => import('./components/whos-capcons-for'));
const WhyCircles = dynamic(() => import('./components/why-circles'));
const WhyNow = dynamic(() => import('./components/why-now'));
const PopupContainer = dynamic(() => import('./components/popup-container'));

export default function MarketingHome() {
  return (
    <div className="bg-primary-blue-gem mb-[-1px]">
      <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
        <div className="relative z-10 mt-[-100px] overflow-hidden">
          <div className="mt-[150px] mb-[100px] h-fit w-full px-[16px] py-[20px] md:py-[50px] lg:mt-0 lg:mb-0 lg:h-[calc(100vh+100px)] lg:flex-none lg:px-[100px] xl:px-[120px] 2xl:px-[150px]">
            <Hero />
          </div>
        </div>
      </div>

      <div className="relative z-40 mt-[-60px] h-fit w-full rounded-t-[36px] bg-white lg:z-30 lg:rounded-t-[100px]">
        <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
          <div className="flex flex-col gap-[24px] px-[16px] py-[50px] lg:gap-[100px] lg:px-[100px] xl:px-[120px] 2xl:px-[200px] 2xl:py-[100px]">
            <FadeInOnScroll delay={0}>
              <WhatIsCapcons />
            </FadeInOnScroll>
            <FadeInOnScroll delay={200}>
              <WhyCircles />
            </FadeInOnScroll>
            <FadeInOnScroll delay={400}>
              <WhyNow />
            </FadeInOnScroll>
            <FadeInOnScroll delay={600}>
              <CapconsPro />
            </FadeInOnScroll>
          </div>
        </div>
      </div>

      <div className="mt-[-10px] w-full bg-white py-[24px] lg:py-[100px]">
        <FadeInOnScroll delay={0}>
          <WhosCapconsFor />
        </FadeInOnScroll>
      </div>

      <div className="">
        <FadeInOnScroll delay={0}>
          <ShopTogetherNow />
        </FadeInOnScroll>
      </div>

      <div className="h-fit w-full rounded-b-[36px] bg-white lg:mt-0 lg:rounded-b-[100px]">
        <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
          <div className="flex flex-col gap-[24px] px-[16px] py-[50px] lg:gap-[100px] lg:px-[100px] xl:px-[120px] 2xl:px-[200px] 2xl:py-[100px]">
            <FadeInOnScroll delay={0}>
              <SocialCommerceTools />
            </FadeInOnScroll>
            <FadeInOnScroll delay={200}>
              <ReadBlogs />
            </FadeInOnScroll>
            <FadeInOnScroll delay={400}>
              <CtaBannerHero />
            </FadeInOnScroll>
          </div>
        </div>

        <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
          <div className="px-[16px] lg:px-[100px] xl:px-[120px] 2xl:px-[200px]">
            <FadeInOnScroll delay={0}>
              <Image
                src={getImageUrl('marketing/footer-banner-img.webp')}
                alt="footer"
                width={1769}
                height={550}
                className="h-full w-full object-contain"
              />
            </FadeInOnScroll>
          </div>
        </div>
      </div>

      <PopupContainer />
    </div>
  );
}
