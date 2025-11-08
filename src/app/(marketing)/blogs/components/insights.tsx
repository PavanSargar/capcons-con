import React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Insights = () => {
  return (
    <div className="bg-primary-blue-gem flex h-[246px] flex-col gap-[20px] xl:gap-[16px] 2xl:gap-[20px] p-[36px] xl:p-[30px] 2xl:p-[36px]">
      <h3 className="font-primary text-center h3-body1-bold text-[#F5F5F5]">
        Insights
      </h3>
      <span className="font-secondary text-center h6-body4-medium text-[#F5F5F5]">
        Explore ideas, stories, and expert insights from creators, innovators,
        and businesses. Stay informed, get inspired, and join the conversation.
      </span>
      <div className='flex items-center justify-center'>
        <div className="flex w-[264px] items-center justify-between gap-2 rounded-[14px] bg-white">
          <Input
            placeholder="Search Blogs"
            className="font-secondary h-full flex-1 rounded-[14px] border-none px-[19px] py-[7px] h7-extra-small-light text-black outline-none placeholder:h7-extra-small-regular placeholder:text-[#A7A7A7] focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Button className="bg-secondary-lime text-primary font-secondary h-[28px] w-[74px] rounded-[14px] px-[22px] py-[6px] font-semibold">
            Find
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Insights;
