import React from 'react';

import { Badge } from '@/components/ui/badge';

export type ContributionArea = {
  label: string;
  value: string;
};

export const contributionAreas: ContributionArea[] = [
  { label: 'Software', value: 'software' },
  { label: 'Sales', value: 'sales' },
  { label: 'Operations', value: 'operations' },
  { label: 'Engineering', value: 'engineering' },
  { label: 'Design', value: 'design' },
  { label: 'Customer service', value: 'customer-service' },
  { label: 'Artificial Intelligence', value: 'artificial-intelligence' },
  { label: 'Human Resource', value: 'human-resource' },
  { label: 'Legal', value: 'legal' },
  { label: 'Machine Learning', value: 'machine-learning' },
  { label: 'Marketing', value: 'marketing' },
];

type Props = {
  selectedArea: string;
  onAreaChange: (area: string) => void;
};

const ContributionAreas = ({ selectedArea, onAreaChange }: Props) => {
  return (
    <div className="flex flex-col gap-[20px] lg:gap-[24px] xl:gap-[28px] 2xl:gap-[36px]">
      <div className="flex flex-col gap-[4px] lg:gap-[12px]">
        <h2 className="font-primary h0-marketing-heading-bold hidden text-center text-[#400E4D] lg:block">
          Make your way to the{' '}
          <span className="font-primary h0-marketing-heading-bold text-[#FFA500]">
            CapCons
          </span>{' '}
          family
        </h2>
        <h2 className="font-primary h2-subheading-bold text-center text-[#400E4D] lg:hidden">
          Make your way to the{' '}
          <span className="font-primary h2-subheading-bold text-[#FFA500]">
            CapCons
          </span>{' '}
          family
        </h2>

        <span className="font-secondary h2-subheading-regular hidden text-center leading-[200%] text-[#400E4D] lg:block">
          In Which area do you want to contribute?
        </span>
        <span className="font-secondary h5-body3-light text-center leading-[200%] text-[#400E4D] lg:hidden">
          In Which area do you want to contribute?
        </span>
      </div>

      <div className="mt-[20px] flex flex-wrap items-center justify-center gap-[6px] lg:mt-0 lg:flex-col lg:gap-[14px] 3xl:gap-[20px]">
        <div className="hidden lg:mb-0 lg:flex lg:flex-nowrap lg:items-center lg:justify-center lg:gap-[20px]">
          {contributionAreas.slice(0, 6).map((area) => (
            <Badge
              key={area.value}
              variant={
                selectedArea === area.value ? 'filter-filled' : 'filter-outline'
              }
              onClick={() => onAreaChange(area.value)}
              className="font-secondary h4-body2-medium cursor-pointer text-[#400E4D]! lg:h-[40px]! xl:h-[46px]! 2xl:h-[56px]!"
            >
              {area.label}
            </Badge>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-nowrap lg:items-center lg:justify-center lg:gap-[20px]">
          {contributionAreas.slice(6, 12).map((area) => (
            <Badge
              key={area.value}
              variant={
                selectedArea === area.value ? 'filter-filled' : 'filter-outline'
              }
              onClick={() => onAreaChange(area.value)}
              className="font-secondary h4-body2-medium cursor-pointer text-[#400E4D]! lg:h-[40px]! xl:h-[46px]! 2xl:h-[56px]!"
            >
              {area.label}
            </Badge>
          ))}
        </div>
        {contributionAreas.map((area) => (
          <Badge
            key={`mobile-${area.value}`}
            variant={
              selectedArea === area.value ? 'filter-filled' : 'filter-outline'
            }
            onClick={() => onAreaChange(area.value)}
            className="font-secondary h4-body2-medium cursor-pointer text-[#400E4D] lg:hidden"
          >
            {area.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default ContributionAreas;
