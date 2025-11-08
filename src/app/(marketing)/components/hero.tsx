'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { CustomButton } from '@/components/custom';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

type Props = {};

const Hero = (props: Props) => {
  const router = useRouter();
  const handleCreateCircleClick = () => {
    router.push('/signup');
    sendGTMEvent({
      event: GTM_EVENTS.CTA.HERO_CREATE_CIRCLE,
      cta_location: 'hero_section',
      cta_text: 'Create Your Circle',
    });
  };

  return (
    <div className="flex h-fit w-full items-center justify-between gap-[130px] lg:h-full">
      <div className="flex flex-col items-center justify-center gap-[16px] lg:items-start lg:justify-start lg:gap-[30px]">
        <h1 className="font-primary 4xl:text-[56px] 4xl:leading-16 hidden font-bold text-white lg:block lg:text-[36px] lg:leading-10 xl:text-[44px] xl:leading-12">
          Build your own branded space to engage, grow, and monetize
        </h1>
        <h1 className="font-primary h1-heading-bold block text-center leading-[28px] font-bold text-white lg:hidden">
          Build your own branded space to engage, grow, and monetize
        </h1>
        <p className="h3-body1-medium font-secondary hidden leading-normal font-medium text-white lg:block">
          without algorithms, ads, or platform drama. CapCons gives creators and
          brands full control of their own private social world.
        </p>
        <p className="font-secondary block text-center text-[12px] leading-normal font-medium text-white lg:hidden">
          without algorithms, ads, or platform drama. CapCons gives creators and
          brands full control of their own private social world.
        </p>
        <CustomButton
          variant="primary"
          onClick={handleCreateCircleClick}
          className="shadow-button font-secondary h2-subheading-semibold hidden lg:block"
        >
          Start Now
        </CustomButton>
        <CustomButton
          onClick={handleCreateCircleClick}
          className="shadow-button font-secondary h3-body1-medium inline-flex lg:hidden"
        >
          Start Now
        </CustomButton>
      </div>
      <Image
        src={getImageUrl('marketing/landing/landing-page-banner.webp')}
        alt="hero-image"
        width={642}
        height={764}
        className="4xl:w-full 4xl:h-[800px] hidden object-contain lg:-mr-16 lg:block lg:h-[500px] lg:w-auto xl:h-[550px] 2xl:h-[700px] 2xl:w-full"
      />
    </div>
  );
};

export default Hero;
