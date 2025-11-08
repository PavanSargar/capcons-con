import React from 'react';

import { MapPin } from 'lucide-react';

import { EventAddress } from '@/lib/api/types';
import { formatEventDate, formatEventTime } from '@/lib/helpers';

import { Clock } from '@/assets/icons';
import Calendar from '@/assets/icons/Calendar';
import Ticket from '@/assets/icons/Ticket';

type Props = {
  address?: EventAddress;
  mode?: 'online' | 'offline';
  scheduleTime?: string;
  organizer?: string;
};

const EventVenueCard = ({ address, mode, scheduleTime, organizer }: Props) => {
  const getLocationDisplay = () => {
    if (!address) return 'Location, Country';

    // Show city and country if available, otherwise show a generic location
    if (address.city && address.country) {
      return `${address.city}, ${address.country}`;
    } else if (address.country) {
      return `Location, ${address.country}`;
    }
    return 'Location, Country';
  };

  return (
    <div className="flex h-[130px] flex-col justify-center gap-[28px] rounded-[16px] bg-[#F6F6F6] px-[16px] py-[12px] lg:hidden">
      <div className="flex items-center justify-between gap-[29px]">
        <div className="flex w-[130px] items-center gap-[8px]">
          <Ticket width={20} height={20} />
          <span className="font-secondary text-[14px] font-medium text-[#2E134D]">
            {mode || 'Offline'}
          </span>
        </div>

        <div className="h-[40px] w-[1px] bg-[#D9D9D9]"></div>

        <div className="flex w-[130px] items-center gap-[8px]">
          <Calendar width={20} height={20} color="#2E134D" />
          <span className="font-secondary text-[14px] font-medium text-[#2E134D]">
            {formatEventDate(scheduleTime)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-[29px]">
        <div className="flex w-[130px] items-center gap-[8px]">
          <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#D9D9D9]">
            <MapPin width={16} height={16} color="#2E134D" />
          </span>
          <span className="font-secondary text-[12px] font-medium text-nowrap text-[#666] lg:text-[14px]">
            {getLocationDisplay()}
          </span>
        </div>

        {/* Vertical Divider for Second Row */}
        <div className="h-[40px] w-[1px] bg-[#D9D9D9]"></div>

        <div className="flex w-[130px] items-center gap-[8px]">
          <Clock width={20} height={20} color="#2E134D" />
          <span className="font-secondary text-[14px] font-medium text-[#2E134D]">
            {formatEventTime(scheduleTime)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventVenueCard;
