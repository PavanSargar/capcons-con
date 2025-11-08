'use client';

import React, { useState } from 'react';

import CurrencySwitch, { Currency } from './currency-switch';
import PlanCard from './plan-card';
import PricingTabs, { PricingPeriod } from './pricing-tabs';

type Props = {};

const ChooseFreePlan = (props: Props) => {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [pricingPeriod, setPricingPeriod] = useState<PricingPeriod>('annual');
  const [openAccordion, setOpenAccordion] = useState<number>(0); // First card (index 0) is open by default

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? -1 : index);
  };

  const preimumFeatures = [
    'Half Ads in For You and Following',
    'Larger reply boost',
    'Get paid to post',
    'Checkmark',
    'Grok with increased limits',
    'Pro, Analytics, Media Studio',
    'Creator Subscriptions',
  ];

  const freeFeatures = [
    'Small reply boost',
    'Encrypted direct messages',
    'Bookmark folders',
    'Highlights tab',
    'Edit post',
    'Longer Posts',
  ];

  // Pricing data structure (all prices in INR)
  const pricingData = {
    free: {
      monthlyPriceINR: 570,
      annualPriceINR: 6835.6,
    },
    pro: {
      monthlyPriceINR: 570,
      annualPriceINR: 6835.6,
    },
    enterprise: {
      monthlyPriceINR: 712,
      annualPriceINR: 8544.51,
    },
  };

  return (
    <div>
      <div className="flex flex-col gap-8">
        <div className="gap01 flex flex-col lg:gap-2">
          <span className="h4-body2-medium text-primary-blue-gem font-secondary hidden leading-[24px] lg:block">
            14 days unlimited free trial. No contract or credit card required.
          </span>
          <span className="text-primary-blue-gem font-secondary block text-[11px] leading-[24px] font-medium lg:hidden">
            14 days unlimited free trial. No contract or credit card required.
          </span>
          <h2 className="font-primary text-light-text-1 text-[20px] leading-normal font-bold lg:text-[32px] 2xl:text-[40px]">
            Choose your plan
          </h2>
        </div>

        <div className="flex flex-col items-center gap-8">
          <CurrencySwitch value={currency} onChange={setCurrency} />

          <PricingTabs value={pricingPeriod} onChange={setPricingPeriod} />
        </div>

        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-center">
          <PlanCard
            title="Free"
            monthlyPriceINR={pricingData.free.monthlyPriceINR}
            annualPriceINR={pricingData.free.annualPriceINR}
            features={freeFeatures}
            planType="Simple"
            currency={currency}
            pricingPeriod={pricingPeriod}
            isOpen={openAccordion === 0}
            onToggle={() => toggleAccordion(0)}
          />
          <PlanCard
            title="Pro"
            monthlyPriceINR={pricingData.pro.monthlyPriceINR}
            annualPriceINR={pricingData.pro.annualPriceINR}
            features={preimumFeatures}
            planType="Favorite"
            currency={currency}
            pricingPeriod={pricingPeriod}
            isOpen={openAccordion === 1}
            onToggle={() => toggleAccordion(1)}
          />
          <PlanCard
            title="Enterprise"
            monthlyPriceINR={pricingData.enterprise.monthlyPriceINR}
            annualPriceINR={pricingData.enterprise.annualPriceINR}
            features={preimumFeatures}
            currency={currency}
            pricingPeriod={pricingPeriod}
            isOpen={openAccordion === 2}
            onToggle={() => toggleAccordion(2)}
          />
        </div>
      </div>
    </div>
  );
};

export default ChooseFreePlan;
