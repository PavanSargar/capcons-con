import * as React from 'react';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { cn } from '@/lib/utils';

interface PhoneNumberSelectProps {
  options: { label: string; value: string }[];
  defaultValue: string;
  placeholder: string;
  className?: string;
}

export function PhoneNumberSelect({
  options,
  className,
  defaultValue = 'IN',
  placeholder,
}: PhoneNumberSelectProps) {
  return (
    <Select defaultValue={defaultValue}>
      <SelectTrigger
        className={cn(
          'font-secondary w-[80px] sm:w-[94px]! bg-transparent! rounded-[8px] border border-[#3E3E3E] px-3 py-3 sm:px-[16px]! sm:py-[12px]! text-sm sm:text-base lg:text-[16px]! leading-[24px]! text-[#A5A5A5]',
          className
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
