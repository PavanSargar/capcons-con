'use client';

import React, { useState } from 'react';

import CtaBannerHero from '@/components/cta-banner-hero';

import FaqHeader from './components/faq-header';
import FaqList from './components/faq-list';

type Props = {};

const FaqsPage = (props: Props) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="">
      <div className="bg-primary-blue-gem">
        <div className="w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]">
          <FaqHeader onSearch={handleSearch} />
        </div>
      </div>
      <div className='w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px]'>
        <FaqList searchQuery={searchQuery} />
      </div>

      <div className="flex w-full min-[1920px]:mx-auto min-[1920px]:w-[1920px] flex-col gap-[100px] rounded-t-[100px] rounded-b-[100px] bg-white px-[16px] py-[50px] lg:px-[100px] xl:px-[120px] 2xl:px-[200px] 2xl:py-[100px]">
        <CtaBannerHero />
      </div>
    </div>
  );
};

export default FaqsPage;
