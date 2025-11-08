'use client'
import React, { useState } from 'react';

import { ChevronDown } from 'lucide-react';

import { CustomButton } from '@/components/custom';
import { cn } from '@/lib/utils';

import FeaturesTable from './features-table';

type Props = {};

const ShowPlanFeature = (props: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-center mb-6">
        <CustomButton 
          variant="primary" 
          className="w-fit transition-all duration-200 font-secondary text-[14px] lg:text-[18px] 2xl:text-[20px]"
          onClick={toggleExpanded}
        >
          {isExpanded ? 'Hide Plan Features' : 'Show Plan Features'}
          <ChevronDown 
            className={cn(
              "ml-2 h-[24px] w-[24px] transition-transform duration-300 ease-in-out",
              isExpanded ? "rotate-180" : "rotate-0"
            )}
          />
        </CustomButton>
      </div>

      <div
        className={cn(
          " transition-all duration-500 ease-in-out font-secondary",
          isExpanded ? "max-h-[1000px] lg:max-h-none lg:h-full w-full opacity-100 lg:overflow-hidden overflow-x-scroll" : "max-h-0 opacity-0"
        )}
      >
        <div className="pb-6">
          <FeaturesTable />
        </div>
      </div>
    </div>
  );
};

export default ShowPlanFeature;
