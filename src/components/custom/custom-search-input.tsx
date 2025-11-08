import Search from '@/assets/icons/Search';

import React from 'react';

import { Input } from '@/components/ui/input';

import { cn } from '@/lib/utils';

import { Button } from '../ui/button';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
  inputClassName?: string;
  variant?: 'primary' | 'secondary';
  buttonText?: string;
  onSearch?: () => void;
  disableDefaultSizing?: boolean; // New prop to disable default text sizing
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      containerClassName = '',
      variant = 'primary',
      inputClassName = '',
      buttonText = 'Find',
      placeholder = 'Search Blogs',
      onSearch,
      disableDefaultSizing = false,
      ...props
    },
    ref
  ) => {
    if (variant === 'secondary') {
      return (
        <div className="flex items-center justify-center">
          <div className="flex w-[264px] items-center justify-between gap-2 rounded-[14px] bg-white lg:w-full lg:rounded-[60px]">
            <Input
              ref={ref}
              placeholder={placeholder}
              className={cn(
                'font-secondary placeholder:h7-extra-small-regular h-full flex-1 rounded-[14px] border-none! px-[19px] py-[7px] text-black outline-none! focus-visible:ring-0! active:ring-0! focus:ring-0! focus-visible:ring-offset-0! lg:h-[60px] lg:rounded-[60px]',
                !disableDefaultSizing &&
                  'text-[12px] placeholder:text-[#A7A7A7] lg:text-[24px]',
                inputClassName
              )}
              {...props}
            />
            <Button
              variant="ghost"
              onClick={onSearch}
              className="bg-secondary-lime text-primary font-secondary h3-body1-medium h-[28px] w-[74px] rounded-[14px] px-[22px] py-[6px] leading-[24px] font-semibold lg:h-[60px] lg:w-[223px] lg:rounded-[60px]"
            >
              {buttonText}
            </Button>
          </div>
        </div>
      );
    }
    return (
      <div className={`relative w-auto lg:rounded-[60px] ${containerClassName}`}>
        <span className="absolute top-[0.6rem] left-2 block   lg:hidden 2xl:left-3">
          <Search height={16} width={16} color='#A5A5A5' />
        </span>
        <span className="absolute top-1/2 left-1 hidden -translate-y-1/2 lg:left-2 lg:block 2xl:left-3">
          <Search height={24} width={24} />
        </span>
        <Input
          ref={ref}
          type="text"
          placeholder={placeholder}
          className={cn(
            'font-secondary outline-none! h-[28px] lg:rounded-[60px] rounded-[14px] py-[16px] pl-3 lg:h-[36px] lg:py-4 lg:pr-7 lg:pl-8 lg:leading-[24px] 2xl:h-[56px] 2xl:pl-10',
            // Mobile styles
            'border-[0.242px] border-[#EAEAEA] bg-[#FBFBFB]',
            // Desktop styles
            'lg:border lg:border-[#CCCCCC] lg:bg-input/10',
            // Remove yellow ring focus styles
            'focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#CCCCCC]',
            inputClassName
          )}
          {...props}
        />
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';

export default SearchInput;
