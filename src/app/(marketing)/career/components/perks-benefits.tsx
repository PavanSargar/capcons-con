import React from 'react';

import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

type Benefit = {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
};

const benefits: Benefit[] = [
  {
    id: 1,
    icon: getImageUrl('marketing/clock.svg'),
    title: 'Flexible working hours',
    description: 'You decide your own leaves and work schedule',
  },
  {
    id: 2,
    icon: getImageUrl('marketing/money.svg'),
    title: 'Competitive salary',
    description: 'You decide your own leaves and work schedule',
  },
  {
    id: 3,
    icon: getImageUrl('marketing/shift.svg'),
    title: 'Growth opportunities',
    description: 'You decide your own leaves and work schedule',
  },
  {
    id: 4,
    icon: getImageUrl('marketing/reward.svg'),
    title: 'Gratifying rewards',
    description: 'You decide your own leaves and work schedule',
  },
];

type Props = {};

const PerksBenefits = (props: Props) => {
  return (
    <div className="px-[16px] lg:px-[80px] 3xl:px-[100px]">
      <h2 className="font-primary text-primary h1-heading-bold text-center leading-[40px]">
        Perks and Benefits
      </h2>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:flex-nowrap lg:justify-center lg:gap-5">
        {benefits.map((benefit) => (
          <div
            key={benefit.id}
            className="flex h-fit w-[160px] flex-col gap-1 rounded-[15px] p-[16px] shadow-[5px_5px_7px_0_rgba(27,57,136,0.11)] lg:h-fit lg:w-[263px] lg:gap-[12px]"
          >
            {benefit.icon && (
              <Image
                src={benefit.icon as string}
                alt={benefit.title}
                width={24}
                height={24}
                className="h-[24px] w-[24px] lg:h-[32px] lg:w-[32px] 2xl:h-[40px] 2xl:w-[40px]"
              />
            )}
            <h3 className="font-secondary text-[#2E134D] text-[18px] 2xl:text-[20px] font-medium leading-[24px]">
              {benefit.title}
            </h3>
            <span className="font-secondary text-[#2E134D] lg:text-[14px] 2xl:text-[16px] hidden leading-[20px] lg:block">
              {benefit.description}
            </span>
            <span className="font-secondary text-[#2E134D] h4-body2-regular block leading-[20px] lg:hidden">
              {benefit.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerksBenefits;
