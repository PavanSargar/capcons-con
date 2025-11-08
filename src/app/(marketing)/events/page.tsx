import CtaBannerHero from '@/components/cta-banner-hero';

import EventContent from './components/event-content';

type Props = {};

const Events = (props: Props) => {
  return (
    <div>
      <div className="bg-primary-blue-gem lg:[180px] flex h-[140px] w-full flex-col items-center justify-center gap-[12px] py-[30px] lg:py-[50px] xl:gap-4 2xl:h-[211px] 2xl:gap-[20px]">
        <h2 className="font-primary text-secondary-lime h0-marketing-heading-bold hidden text-center leading-[28px] font-bold lg:block lg:text-[40px] lg:leading-normal">
          The Best Events for You!
        </h2>
        <h2 className="font-primary text-secondary-lime h1-heading-bold block text-center leading-[28px] font-bold lg:hidden lg:text-[40px] lg:leading-normal">
          The Best Events for You!
        </h2>
        <span className="font-secondary h1-heading-medium hidden text-center text-[14px] leading-[18px] text-[#F5F5F5] lg:block lg:text-center lg:text-[32px] lg:leading-normal">
          "Connecting People, Creating Memories."
        </span>
        <span className="font-secondary h6-body4-medium block text-center leading-normal font-medium text-[#F5F5F5] lg:hidden">
          "Connecting People, Creating Memories."
        </span>
      </div>
      <div className="px-[16px] py-[20px] min-[1920px]:px-0 md:py-[50px] lg:px-[20px] xl:px-[50px] 2xl:px-[100px]">
        <div className="py-8 xl:mx-auto xl:py-6 2xl:py-8">
          <EventContent />
          <div className="mt-[80px] mb-[36px] lg:mb-0">
            <CtaBannerHero />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
