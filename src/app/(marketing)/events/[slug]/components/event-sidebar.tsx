'use client';

import React, { useState, useEffect } from 'react';

import QuantityCard from '@/components/custom/quantity-card';
import { Button } from '@/components/ui/button';
import { Event } from '@/lib/api/types';
import { getCurrencySymbol } from '@/lib/helpers';

type Props = {
  event?: Event | null;
  startTime?: string;
  price?: number;
  currency?: string;
};

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
}

const EventSidebar = ({ event, startTime, price, currency }: Props) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    if (!startTime) return;

    const calculateTimeLeft = (): TimeLeft => {
      const difference = new Date(startTime).getTime() - new Date().getTime();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60)
        };
      }
      
      return { days: 0, hours: 0, minutes: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [startTime]);
  return (
    <div className="m-0 rounded-[24px] p-0 shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] lg:rounded-[36px] 2xl:rounded-[24px]">
      <div className="flex w-full flex-col items-start gap-3 rounded-t-[24px] bg-[#FF9C0066] p-3 lg:gap-[20px] lg:rounded-t-[24px] lg:p-[20px] 2xl:gap-4 2xl:p-4">
        <span className="h2-subheading-bold leading-[20px] text-[#2E134D] lg:leading-[30px]">Event Starts in</span>
        <div className="flex items-center gap-3 lg:gap-[20px] 2xl:gap-4">
          <div className="flex h-[60px] w-[96px] flex-col items-center justify-center gap-1 rounded-[8px] bg-[#FF9C00] p-3 lg:h-[100px] lg:w-[130px] lg:gap-[10px] lg:rounded-[16px] lg:bg-secondary-orange lg:text-primary 2xl:h-[120px] 2xl:w-[150px] 2xl:gap-[12px]">
            <span className="h1-heading-bold leading-[28px] text-[#2E134D] lg:h0-marketing-heading-bold lg:leading-normal lg:text-primary">
              {timeLeft.days}
            </span>
            <span className="h2-subheading-regular leading-[20px] text-[#2E134D] lg:h1-heading-regular lg:leading-[40px] lg:text-primary">
              Days
            </span>
          </div>
          <div className="flex h-[60px] w-[96px] flex-col items-center justify-center gap-1 rounded-[8px] bg-[#FF9C00] p-3 lg:h-[100px] lg:w-[130px] lg:gap-[10px] lg:rounded-[16px] lg:bg-secondary-orange lg:text-primary 2xl:h-[120px] 2xl:w-[150px] 2xl:gap-[12px]">
            <span className="h1-heading-bold leading-[28px] text-[#2E134D] lg:h0-marketing-heading-bold lg:leading-normal lg:text-primary">
              {timeLeft.hours}
            </span>
            <span className="h2-subheading-regular leading-[20px] text-[#2E134D] lg:h1-heading-regular lg:leading-[40px] lg:text-primary">
              Hours
            </span>
          </div>
          <div className="flex h-[60px] w-[96px] flex-col items-center justify-center gap-1 rounded-[8px] bg-[#FF9C00] p-3 lg:h-[100px] lg:w-[130px] lg:gap-[10px] lg:rounded-[16px] lg:bg-secondary-orange lg:text-primary 2xl:h-[120px] 2xl:w-[150px] 2xl:gap-[12px]">
            <span className="h1-heading-bold leading-[28px] text-[#2E134D] lg:h0-marketing-heading-bold lg:leading-normal lg:text-primary">
              {timeLeft.minutes}
            </span>
            <span className="h2-subheading-regular leading-[20px] text-[#2E134D] lg:h1-heading-regular lg:leading-[40px] lg:text-primary">
              Minutes
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start gap-2 self-stretch p-3 lg:gap-[20px] lg:bg-[#F6F6F6] lg:p-[20px] 2xl:gap-[24px] 2xl:p-[24px]">
        <span className="h2-subheading-bold leading-[20px] text-[#2E134D] lg:leading-[30px]">
          Get your Tickets
        </span>
        <div className="flex items-center justify-between self-stretch lg:justify-between">
          <span className="h2-subheading-regular leading-[20px] text-[#2E134D] lg:leading-[30px]">
            No. of people
          </span>
          <QuantityCard
            quantity={1}
            onIncrement={() => {}}
            onDecrement={() => {}}
          />
        </div>
        <div className="flex flex-col gap-2 self-stretch lg:gap-[20px] 2xl:gap-[24px]">
          <span className="text-[26px] font-bold leading-[28px] text-[#2E134D] lg:h0-marketing-heading-bold lg:leading-normal lg:text-primary">
            {getCurrencySymbol(currency)} {price?.toFixed?.(2)}
          </span>
          <Button className="flex h-auto items-center justify-center gap-[10px] self-stretch bg-[#39089D] p-3 px-[10px] h3-body1-medium leading-[18px] text-white lg:h-[50px] lg:rounded-[8px] lg:px-[10px] lg:py-[15px] lg:leading-[24px] 2xl:h-[60px] 2xl:py-[18px]">
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventSidebar;
