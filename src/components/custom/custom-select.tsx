import * as SelectPrimitive from '@radix-ui/react-select';

import * as React from 'react';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';

import { cn } from '@/lib/utils';

import { ChevronDown } from '@/assets/icons';

interface CustomSelectProps {
  options: { label: string; value: string }[];
  onSelect: (value: string) => void;    
  placeholder?: string;
}

const CustomSelect = ({ options, onSelect, placeholder }: CustomSelectProps) => {
  return (
    <Select onValueChange={onSelect}>
      <SelectPrimitive.Trigger
        className={cn(
          'font-secondary h3-body1-medium focus-visible:ring-ring flex h-[34px] w-full items-center justify-between gap-2 rounded-[4px] border border-[#A5A5A5] bg-transparent px-3 py-2 text-sm whitespace-nowrap outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50'
        )}
      >
        <SelectValue placeholder={placeholder} />
        <SelectPrimitive.Icon asChild>
          <ChevronDown color="#2E134D" className="h-5 w-5" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectContent className="font-secondary">
        <SelectGroup>
          {options?.map((option) => (
            <SelectItem key={option?.value} value={option?.value}>
              {option?.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default CustomSelect;
