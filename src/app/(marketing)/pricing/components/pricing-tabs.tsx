'use client';

import React from 'react';

import { cn } from '@/lib/utils';

export type PricingPeriod = 'annual' | 'monthly';

interface PricingTabsProps {
  value: PricingPeriod;
  onChange: (period: PricingPeriod) => void;
  className?: string;
}

const PricingTabs: React.FC<PricingTabsProps> = ({
  value,
  onChange,
  className,
}) => {
  return (
    <div className={cn('flex justify-center', className)}>
      <div className="relative">
        <div className="flex">
          <button
            onClick={() => onChange('annual')}
            className={cn(
              'relative w-[150px] lg:w-[254px] py-3 text-center font-medium transition-all duration-200',
              'text-base lg:text-base xl:text-lg 2xl:text-xl',
              'font-[Montserrat] leading-[125%]',
              value === 'annual'
                ? 'text-[#39089D]'
                : 'text-[#2C1B3D] hover:text-[#39089D]'
            )}
          >
            Annual
            <div
              className={cn(
                'absolute bottom-0 left-1/2 -translate-x-1/2 transform transition-all duration-200',
                'h-[5px] w-[150px] lg:w-[254px] shrink-0 bg-[#39089D]',
                value === 'annual' ? 'opacity-100' : 'opacity-0'
              )}
            />
          </button>

          <button
            onClick={() => onChange('monthly')}
            className={cn(
              'relative w-[150px] lg:w-[254px] py-3 text-center font-medium transition-all duration-200',
              'text-base lg:text-base xl:text-lg 2xl:text-xl',
              'font-[Montserrat] leading-[125%]',
              value === 'monthly'
                ? 'text-[#39089D]'
                : 'text-[#2C1B3D] hover:text-[#39089D]'
            )}
          >
            Monthly
            <div
              className={cn(
                'absolute bottom-0 left-1/2 -translate-x-1/2 transform transition-all duration-200',
                'h-[5px] w-[150px] lg:w-[254px] shrink-0 bg-[#39089D]',
                value === 'monthly' ? 'opacity-100' : 'opacity-0'
              )}
            />
          </button>
        </div>
        <div className="absolute right-0 bottom-0 left-0 h-[1.3px] bg-[#3e3e3e]" />
      </div>
    </div>
  );
};

export default PricingTabs;
