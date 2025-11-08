import CtaBannerHero from '@/components/cta-banner-hero';

import {
  CareerHeader,
  JobSection,
  PerksBenefits,
  WorkPolicy,
} from './components';

type Props = {};

const Career = (props: Props) => {
  return (
    <div className="bg-primary-blue-gem ">
      <div className="flex flex-col rounded-b-[36px] lg:rounded-b-[100px] gap-[24px] bg-white lg:gap-[40px] xl:gap-[60px] 2xl:gap-[80px]">
        <CareerHeader />

        <WorkPolicy />

        <PerksBenefits />

        <JobSection />

        <div className="flex flex-col items-center justify-center gap-2 lg:gap-4">
          <span className="font-primary h1-heading-bold hidden text-center text-[#400E4D] lg:block">
            Not able to find what you are looking for?
          </span>
          <span className="font-primary h3-body1-medium text-center leading-[18px] text-[#400E4D] lg:hidden">
            Not able to find what you are looking for?
          </span>
          <a
            className="font-secondary text-center text-[12px] leading-[200%] text-[#FFA500] lg:text-[20px] xl:text-[22px] 2xl:text-[24px]"
            href="mailto:careers@capcons.com"
          >
            careers@capcons.com
          </a>
        </div>

        <div className="mb-[40px] px-[16px] lg:mb-[80px] lg:px-[150px]">
          <CtaBannerHero />
        </div>
      </div>
    </div>
  );
};

export default Career;
