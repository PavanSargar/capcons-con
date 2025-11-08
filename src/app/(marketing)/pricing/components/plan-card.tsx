import React from 'react';

import { Check, ChevronDown } from 'lucide-react';

import { CustomButton } from '@/components/custom';

import { convertCurrency, formatPrice } from '@/lib/helpers';
import { cn } from '@/lib/utils';

import { Currency } from './currency-switch';

interface PlanCardProps {
  title: string;
  monthlyPriceINR: number;
  annualPriceINR: number;
  features: string[];
  planType?: 'Simple' | 'Favorite';
  currency: Currency;
  pricingPeriod: 'annual' | 'monthly';
  isCustom?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
}

const PlanCard = ({
  title,
  monthlyPriceINR,
  annualPriceINR,
  features,
  planType,
  currency,
  pricingPeriod,
  isCustom = false,
  isOpen = false,
  onToggle,
}: PlanCardProps) => {
  const monthlyPrice =
    currency === 'USD'
      ? convertCurrency(monthlyPriceINR, 'INR', 'USD')
      : monthlyPriceINR;

  const annualPrice =
    currency === 'USD'
      ? convertCurrency(annualPriceINR, 'INR', 'USD')
      : annualPriceINR;

  const displayPrice = pricingPeriod === 'annual' ? annualPrice : monthlyPrice;
  const displayAnnualPrice = annualPrice;

  return (
    <div
      className={cn(
        'relative flex w-full flex-col items-start justify-between overflow-hidden rounded-[18px] border border-[#A43499] bg-[#EEE8F7] px-[20px] py-[22px] transition-all duration-300 ease-in-out lg:max-w-[320px] lg:items-center lg:px-[20px] lg:py-[28px] 2xl:max-w-[382px] 2xl:px-[26px] 2xl:py-[36px]',
        isOpen ? 'h-[580px]' : 'h-[150px]',
        'lg:h-[580px] 2xl:h-[693px]'
      )}
    >
      {planType && (
        <span className="font-secondary absolute top-0 right-0 rounded-tr-[16px] rounded-bl-[22px] bg-[#A43499] px-[28px] py-[6px] text-[0.875rem] font-semibold text-white lg:py-[6px] lg:text-[0.875rem] 2xl:px-[34px] 2xl:py-[7px] 2xl:text-[1rem]">
          {planType}
        </span>
      )}

      {onToggle && (
        <button
          onClick={onToggle}
          className="absolute top-[70px] right-[20px] rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 lg:hidden"
          aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${title} plan details`}
        >
                     <ChevronDown
             className={cn(
               'h-3 w-3 transition-transform duration-300',
               isOpen && 'rotate-180'
             )}
             style={{
               strokeWidth: '3px',
               stroke: '#000'
             }}
           />
        </button>
      )}

      <div className="flex flex-col gap-2 lg:gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-primary leading-normal font-bold text-[#A43499] lg:text-[16px] 2xl:text-[21px]">
            {title}
          </h3>
        </div>
        <span className="font-secondary text-dark-bg-1 text-[30px] font-bold lg:text-[32px] lg:leading-[38px] 2xl:text-[40px] 2xl:leading-[48px]">
          {isCustom ? '$Custom' : formatPrice(displayPrice, currency, isCustom)}

          <span className="text-dark-bg-1 text-[14px] font-medium lg:text-sm lg:leading-[18px] 2xl:text-base 2xl:leading-[21px]">
            {`/${pricingPeriod === 'annual' ? 'Year' : 'Month'}`}
          </span>
        </span>
        {!isCustom && (
          <span className="font-secondary text-dark-bg-1 font-medium lg:text-sm lg:leading-[18px] 2xl:text-base 2xl:leading-[21px]">
            {formatPrice(displayAnnualPrice, currency)} billed annually
          </span>
        )}
      </div>

      <div
        className={cn(
          'flex flex-col lg:gap-2 2xl:gap-3',
          !isOpen && 'hidden lg:flex'
        )}
      >
        {features.map((feature, index) => (
          <span
            key={index}
            className="font-secondary text-dark-bg-1 flex items-center gap-2 font-medium lg:text-sm lg:leading-[18px] 2xl:text-base 2xl:leading-[21px]"
          >
            <Check color="#A43499" className="lg:h-3 lg:w-3 2xl:h-4 2xl:w-4" />{' '}
            {feature}
          </span>
        ))}
      </div>

      <div
        className={cn(
          'flex w-full items-center justify-start',
          !isOpen && 'hidden lg:flex'
        )}
      >
        <CustomButton
          variant="secondary"
          className="font-secondary w-fit rounded-[24px] bg-[#8E2784] lg:h-[40px] lg:px-[20px]! lg:text-[14px]! 2xl:h-[47px] 2xl:px-[24px]! 2xl:text-[16px]!"
        >
          Start your Free Trial
        </CustomButton>
      </div>
    </div>
  );
};

export default PlanCard;
