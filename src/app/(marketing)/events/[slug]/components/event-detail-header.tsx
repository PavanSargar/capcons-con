'use client';

import React, { useState } from 'react';

import Image from 'next/image';

import SharePopup from '@/components/share-popup';

import { Event, EventAddress } from '@/lib/api/types';
import { formatEventDate, formatEventTime } from '@/lib/helpers';
import { getImageUrl } from '@/lib/utils';

import { Clock, Share } from '@/assets/icons';
import Calendar from '@/assets/icons/Calendar';
import Ticket from '@/assets/icons/Ticket';

import EventVenueCard from './event-venue-card';

type Props = {
  event?: Event | null;
  title?: string;
  bannerImage?: string;
  mode?: 'online' | 'offline';
  scheduleTime?: string;
  organizer?: string;
  address?: EventAddress;
};

const EventDetailHeader = ({
  event,
  title,
  bannerImage,
  mode,
  scheduleTime,
  organizer,
  address,
}: Props) => {
  const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);

  const handleShareClick = () => {
    setIsSharePopupOpen(true);
  };

  const handleCloseSharePopup = () => {
    setIsSharePopupOpen(false);
  };

  return (
    <div className="flex flex-col gap-[24px]">
      <div className="relative">
        <Image
          src={
            bannerImage || getImageUrl('marketing/blogs/blog-featured-img.png')
          }
          alt="event-banner"
          height={360}
          width={1134}
          className="h-[128px] w-fit rounded-[16px] object-cover lg:w-[320px] lg:rounded-[36px] xl:h-[340px] 2xl:h-[360px]"
        />
      </div>
      <div className="flex flex-col gap-[12px]">
        <h1 className="font-primary h0-marketing-heading-bold hidden text-[16px] font-bold text-[#2E134D] lg:block lg:text-[40px]">
          {title}
        </h1>
        <h1 className="font-secondary text-primary h2-subheading-bold mb-3 lg:mb-6 leading-[20px] lg:leading-[40px]">
          {title}
        </h1>

        <div className="hidden flex-col gap-2 rounded-[8px] bg-[#F6F6F6] px-[12px] py-[8px] lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:rounded-[14px] lg:px-[12px] lg:py-[10px] xl:rounded-[16px] xl:px-[14px] xl:py-[11px] 2xl:px-[16px] 2xl:py-[12px]">
          <div className="flex flex-col gap-2 lg:flex-1 lg:flex-row lg:items-center lg:gap-0 lg:divide-x lg:divide-[#A5A5A5]">
            <div className="flex h-[40px] w-fit items-center justify-center gap-[6px] lg:h-[48px] lg:flex-1 lg:gap-[6px] xl:h-[52px] xl:gap-[7px] 2xl:h-[60px] 2xl:gap-[8px]">
              <Ticket
                width={16}
                height={16}
                className="lg:h-5 lg:w-5 xl:h-6 xl:w-6"
              />
              <span className="font-secondary h5-body3-medium text-[12px] font-medium text-[#2E134D] lg:text-[18px] xl:text-[19px] 2xl:text-[20px]">
                {mode}
              </span>
            </div>
            <div className="flex h-[40px] w-fit items-center justify-center gap-[6px] lg:h-[48px] lg:flex-1 lg:gap-[6px] xl:h-[52px] xl:gap-[7px] 2xl:h-[60px] 2xl:gap-[8px]">
              <Calendar
                width={16}
                height={16}
                className="lg:h-5 lg:w-5 xl:h-6 xl:w-6"
              />
              <span className="font-secondary h5-body3-medium text-[12px] font-medium text-[#2E134D] lg:text-[18px] xl:text-[19px] 2xl:text-[20px]">
                {formatEventDate(scheduleTime)}
              </span>
            </div>
            <div className="flex h-[40px] w-fit items-center justify-center gap-[6px] lg:h-[48px] lg:flex-1 lg:gap-[6px] xl:h-[52px] xl:gap-[7px] 2xl:h-[60px] 2xl:gap-[8px]">
              <Clock
                width={16}
                height={16}
                className="lg:h-5 lg:w-5 xl:h-6 xl:w-6"
              />
              <span className="font-secondary h5-body3-medium text-[12px] font-medium text-[#2E134D] lg:text-[18px] xl:text-[19px] 2xl:text-[20px]">
                {formatEventTime(scheduleTime)}
              </span>
            </div>
            <div className="flex h-[40px] w-fit items-center justify-center gap-[6px] lg:h-[48px] lg:flex-1 lg:gap-[6px] xl:h-[52px] xl:gap-[7px] 2xl:h-[60px] 2xl:gap-[8px]">
              <span className="h-[24px] w-[24px] rounded-full bg-[#D9D9D9] lg:h-[28px] lg:w-[28px] xl:h-[30px] xl:w-[30px] 2xl:h-[34px] 2xl:w-[34px]"></span>
              <span className="text-primary font-secondary h5-body3-medium text-[12px] font-medium lg:text-[18px] xl:text-[19px] 2xl:text-[20px]">
                {organizer}
              </span>
            </div>
          </div>
          <div className="flex h-[40px] w-[40px] items-center justify-center self-center lg:ml-[12px] lg:h-[48px] lg:w-[48px] xl:ml-[14px] xl:h-[52px] xl:w-[52px] 2xl:ml-[16px] 2xl:h-[60px] 2xl:w-[60px]">
            <button
              onClick={handleShareClick}
              className="flex h-full w-full items-center justify-center rounded-lg transition-colors hover:bg-gray-100"
            >
              <Share
                width={32}
                height={32}
                color="#A5A5A5"
                className="lg:h-[40px] lg:w-[40px] xl:h-[44px] xl:w-[44px] 2xl:h-[50px] 2xl:w-[50px]"
              />
            </button>
          </div>
        </div>
        <EventVenueCard
          address={address}
          mode={mode}
          scheduleTime={scheduleTime}
          organizer={organizer}
        />
      </div>

      <SharePopup
        isOpen={isSharePopupOpen}
        onClose={handleCloseSharePopup}
        title={title || 'Event'}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />
    </div>
  );
};

export default EventDetailHeader;
