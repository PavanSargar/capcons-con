'use client';

import React, { useState } from 'react';

import SearchInput from '@/components/custom/custom-search-input';

type Props = {
  onSearch?: (query: string) => void;
};

const FaqHeader = (props: Props) => {
  const { onSearch } = props;
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    onSearch?.(searchQuery.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  return (
    <div className="flex h-fit w-full flex-col items-center justify-center gap-[12px] py-[30px] lg:gap-[30px] lg:py-[50px] xl:gap-4 2xl:h-fit 2xl:gap-[50px]">
      <div>
        <h2 className="font-primary text-secondary-lime h0-marketing-heading-bold hidden text-center leading-[28px] font-bold lg:block lg:text-[40px] lg:leading-normal">
          FAQ’s
        </h2>
        <h2 className="font-primary text-secondary-lime h1-heading-bold block text-center leading-[28px] font-bold lg:hidden lg:text-[40px] lg:leading-normal">
          FAQ’s
        </h2>
        <span className="font-secondary h1-heading-medium hidden text-center text-[14px] leading-[18px] text-[#F5F5F5] lg:block lg:text-center lg:text-[32px] lg:leading-normal">
          Skip the guessing game—find everything in “Quick Answers”
        </span>
        <span className="font-secondary h6-body4-medium block text-center leading-normal font-medium text-[#F5F5F5] lg:hidden">
          Skip the guessing game—find everything in “Quick Answers”
        </span>
      </div>
      <div className="w-full lg:w-[840px]">
        <SearchInput
          placeholder="Search FAQs"
          variant="secondary"
          buttonText="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          onSearch={handleSearch}
          disableDefaultSizing={true}
          inputClassName=" lg:placeholder:text-[18px]! 2xl:placeholder:text-[20px]! placeholder:text-[14px]! text-[14px]! lg:text-[18px]! 2xl:text-[20px]! placeholder:text-[#A7A7A7]"
          // className="text-[16px] placeholder:text-[16px] placeholder:text-[#A7A7A7] lg:text-[18px] lg:placeholder:text-[18px] 2xl:text-[20px] 2xl:placeholder:text-[20px]"
        />
      </div>
    </div>
  );
};

export default FaqHeader;
