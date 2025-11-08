'use client';

import React from 'react';

import { Switch } from '@/components/ui/switch';

import { cn } from '@/lib/utils';

export type Currency = 'INR' | 'USD';

interface CurrencySwitchProps {
  value: Currency;
  onChange: (currency: Currency) => void;
  className?: string;
}

const CurrencySwitch: React.FC<CurrencySwitchProps> = ({
  value,
  onChange,
  className,
}) => {
  const handleSwitchChange = (checked: boolean) => {
    onChange(checked ? 'USD' : 'INR');
  };

  return (
    <div className={cn('flex items-center', className)}>
      <div className="relative">
        <Switch
          checked={value === 'USD'}
          onCheckedChange={handleSwitchChange}
          className={cn(
            'data-[state=checked]:bg-primary-blue-gem data-[state=unchecked]:bg-primary-blue-gem',
            'h-[43px] w-[180px] cursor-pointer rounded-[22px] border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0'
          )}
        />

        <div className="pointer-events-none absolute inset-0 flex ">
          <div
            className={cn(
              'font-secondary flex flex-1 items-center justify-center font-medium transition-colors duration-200',
              'text-[16px] lg:text-[16px] xl:text-[18px] 2xl:text-[20.36px]',
              'leading-[125%]',
              value === 'INR' ? 'text-[#2C1B3D]' : 'text-white'
            )}
          >
            INR
          </div>

          <div
            className={cn(
              'font-secondary flex flex-1 items-center justify-center font-medium transition-colors duration-200',
              'text-[16px] lg:text-[16px] xl:text-[18px] 2xl:text-[20.36px]',
              'leading-[125%]',
              value === 'USD' ? 'text-[#2C1B3D]' : 'text-white'
            )}
          >
            USD
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencySwitch;
