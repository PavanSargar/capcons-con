import React from 'react';

import { cn } from '@/lib/utils';

interface EventDetailItemProps {
  label: string;
  value: string;
  hideBorder?: boolean;
  truncate?: boolean;
}

const EventDetailItem: React.FC<EventDetailItemProps> = ({
  label,
  value,
  hideBorder,
  truncate = false,
}) => {
  return (
    <div
      className={cn(
        'border-primary flex flex-col items-center justify-center gap-1 lg:gap-2 border-r px-[16px] py-2 2xl:px-6 min-[1680px]:px-8',
        hideBorder && 'border-none'
      )}
    >
      <p className="font-secondary lg:text-primary text-center h5-body3-regular leading-[16px] font-normal text-[#A5A5A5] lg:leading-5">
        {label}
      </p>
      <p className="font-secondary text-primary text-center h3-body1-medium leading-[18px] font-medium truncate lg:leading-6">
        {truncate ? `${value.substring(0, 10)}...` : value}
      </p>
    </div>
  );
};

export default EventDetailItem;
