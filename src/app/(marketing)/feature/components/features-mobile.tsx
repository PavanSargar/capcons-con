'use client';

import React, { useState, useEffect } from 'react';

import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { cn, getImageUrl } from '@/lib/utils';
import { sendGTMEvent, GTM_EVENTS } from '@/lib/tracking';

type Props = {};

const tabs = [
  { label: 'No Algorithm', value: 'no-algorithm' },
  { label: 'Monetize', value: 'monetize' },
  { label: 'Privacy', value: 'privacy' },
  { label: 'Events', value: 'events' },
  { label: 'Gamification', value: 'gamification' },
];

const FeaturesMobile = (props: Props) => {
  const [activeTab, setActiveTab] = useState(tabs[0].value);



  // Handle tab change with tracking
  const handleTabChange = (tabValue: string) => {
    setActiveTab(tabValue);
    sendGTMEvent({
      event: GTM_EVENTS.FEATURE.TAB_CLICK,
      tab_name: tabs.find(tab => tab.value === tabValue)?.label || tabValue,
      section: 'features_mobile',
      page: 'features'
    });
  };

  // Handle Know More button click
  const handleKnowMoreClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.FEATURE.MOBILE_KNOW_MORE,
      button_text: 'Know More',
      section: 'features_mobile',
      page: 'features'
    });
  };

  const renderContent = (activeTab: string) => {
    switch (activeTab) {
      case 'no-algorithm':
        return <FeatureCard variant="primary" />;
      case 'monetize':
        return <FeatureCard variant="primary" />;
      case 'privacy':
        return <FeatureCard variant="primary" />;
    }
  };
  return (
    <div className="flex flex-col gap-[24px] px-[16px] py-[8px] lg:hidden">
      <h2 className="font-primary h1-heading-bold text-primary-blue-gem text-center leading-[28px]">
        Integrate, Monetise and control navigate with all your members
      </h2>
      <div className="flex flex-col gap-[32px]">
        <FeatureTabs
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          tabs={tabs}
        />
        {renderContent(activeTab)}
      </div>

      <div className="flex flex-col gap-[32px]">
        <h2 className="font-primary h1-heading-bold text-primary-blue-gem text-center leading-[28px]">
          Integrate, Monetise and control navigate with all your members
        </h2>
        <Image
          src={getImageUrl('/marketing/landing/feature-2-mobile.png')}
          alt="feature-2"
          width={418}
          height={245}
        />
        <div className="flex flex-col gap-[24]">
          <FeatureCard
            icon={getImageUrl('/marketing/landing/feature-icon-1.svg')}
            variant="secondary"
          />
          <FeatureCard
            icon={getImageUrl('/marketing/landing/feature-icon-2.svg')}
            variant="secondary"
          />
          <FeatureCard
            icon={getImageUrl('/marketing/landing/feature-icon-3.svg')}
            variant="secondary"
          />
        </div>

        <div className='flex items-center justify-center'>
          <Button 
            onClick={handleKnowMoreClick}
            className="bg-primary-blue-gem font-secondary h3-body1-medium w-fit rounded-[10px] px-[16px] py-[8px] leading-[18px]">
            Know More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturesMobile;

interface FeatureTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: {
    label: string;
    value: string;
  }[];
}

const FeatureTabs = ({ activeTab, setActiveTab, tabs }: FeatureTabsProps) => {
  return (
    <Carousel
      opts={{
        align: 'start',
        dragFree: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-3">
        {tabs.map((tab) => (
          <CarouselItem key={tab.value} className="basis-auto pl-3">
            <button
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                'font-secondary flex items-center justify-center border border-transparent px-[6px] py-1 text-[12px] leading-[16px] font-normal text-[#A5A5A5]',
                activeTab === tab.value &&
                  'border-b-primary-blue-gem text-primary-blue-gem font-bold text-nowrap'
              )}
            >
              {tab.label}
            </button>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

interface FeatureCardProps {
  variant: 'primary' | 'secondary';
  icon?: string;
}
const FeatureCard = ({ variant, icon = '' }: FeatureCardProps) => {
  if (variant === 'primary')
    return (
      <div>
        <Image
          src={getImageUrl('/marketing/landing/feature-1-mobile.png')}
          alt="feature-1"
          width={358}
          height={223}
        />
        <div className="flex flex-col gap-2 rounded-[16px] bg-[#F6F6F6] p-4">
          <h3 className="font-primary text-4 text-primary-blue-gem leading-[20px] font-bold capitalize">
            NO ALGORITHM, NO LIMITS, JUST YOU & YOUR AUDIENCE
          </h3>
          <p className="font-secondary text-[14px] leading-[18px] font-medium text-[#847E7C]">
            ultricies venenatis lectus. Donec ultrices erat augue, at laoreet
            felis condimentum eget. Pellentesque posuere leo posuere, auctor
            eros id, lobortis nisl. Quisque blandit magna quis venenatis
            lacinia. Sed vitae nibh vitae lectus pretium mollis a et neque.
          </p>
          <div className="flex justify-start">
            <Button
              variant="link"
              className="font-secondary w-fit p-0 text-[14px] leading-[18px] font-medium text-[#6E40A3]"
            >
              Know More
            </Button>
          </div>
        </div>
      </div>
    );

  if (variant === 'secondary') {
    return (
      <div className="flex h-fit items-start gap-[16px] rounded-[16px] bg-[#82B3FF2E] px-[16px] py-[8px]">
        <Image
          className="h-[21px] w-[21px]"
          src={getImageUrl('/marketing/landing/feature-icon-1.svg')}
          alt="feature-icon-1"
          width={21}
          height={21}
        />
        <div className="flex flex-col gap-1">
          <h3 className="font-primary h2-subheading-bold leading-[20px] font-bold text-[#2E134D] capitalize">
            Lorem ipsum
          </h3>
          <p className="font-secondary h3-body1-medium leading-[18px] text-[#2E134D]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt.
          </p>
        </div>
      </div>
    );
  }
};
