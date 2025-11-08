'use client';

import React from 'react';

import Image from 'next/image';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { Event } from '@/lib/api';
import {
  formatEventDateTime,
  formatEventLocationFromAddress,
  formatEventType,
} from '@/lib/helpers';
import { getImageUrl } from '@/lib/utils';
import { sendGTMEvent, GTM_EVENTS } from '@/lib/tracking';

import EventDetailItem from './event-detail-item';

interface EventCardProps {
  event: Event;
}

const EventCard = ({ event }: EventCardProps) => {
  const { date, time } = formatEventDateTime(event?.schedule_time);
  const location = formatEventLocationFromAddress(event?.address);
  const eventType = formatEventType(event?.event_type);
  const price = event?.offer_price || event?.price || 0;

  const handleViewDetailsClick = () => {
    sendGTMEvent({ 
      event: GTM_EVENTS.EVENTS.EVENT_VIEW,
      event_title: event?.title || 'Untitled Event',
      event_id: event?._id,
      event_type: eventType,
      event_price: price,
      event_date: date,
      event_location: location,
      click_location: 'event_card'
    });
  };

  return (
    <div className="w-full rounded-[24px] bg-white px-[16px] py-[12px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.15)] sm:w-full md:w-full lg:max-w-[380px]  2xl:max-w-[490px] min-[1680px]:max-w-[550px]">
      <div className="flex items-center gap-[16px]">
        <Image
          className="h-[100px] w-[160px] rounded-[12px] object-cover"
          src={
            event?.banner_image ||
            getImageUrl('marketing/blogs/blog-featured-img.png')
          }
          alt={event?.title || 'Event image'}
          width={160}
          height={100}
        />
        <div className="flex flex-col gap-[8px]">
          <Badge className="bg-secondary-orange font-secondary text-primary h6-body4-light hidden h-auto flex-shrink-0 items-center justify-center gap-[10px] rounded-[4px] border-none px-[8px] py-[2px] leading-3 font-light lg:flex lg:h-[20px] lg:rounded-[4px] lg:py-[10px] lg:leading-4">
            {eventType}
          </Badge>
          <Badge className="bg-secondary-orange font-secondary text-primary h5-body3-light flex h-auto flex-shrink-0 items-center justify-center gap-[10px] rounded-[4px] border-none px-[8px] py-[2px] leading-3 font-light lg:hidden lg:h-[20px] lg:rounded-[4px] lg:py-[10px] lg:leading-4">
            {eventType}
          </Badge>
          <span className="font-secondary h3-body1-medium hidden text-[12px] leading-normal font-semibold lg:block">
            {event?.title || 'Untitled Event'}
          </span>
          <span className="font-secondary h7-extra-small-medium block leading-normal lg:hidden">
            {event?.title || 'Untitled Event'}
          </span>
        </div>
      </div>
      <div className="flex items-center border-b border-[#A5A5A5] py-[12px]">
        <EventDetailItem label="Date" value={date} />
        <EventDetailItem label="Time" value={time} />
        <EventDetailItem
          hideBorder
          label="Location"
          truncate
          value={location}
        />
      </div>
      <div className="flex w-full items-center justify-between pt-[12px]">
        <div className="flex flex-col gap-[8px]">
          <span className="font-secondary text-[16px] leading-[19px] font-semibold text-[#2E134D] lg:text-[20px] lg:leading-[24px]">
            {price === 0 ? 'Free' : `₹${price}`}
          </span>
        </div>
        <Button
          variant="ghost"
          onClick={handleViewDetailsClick}
          className="bg-secondary-lime font-secondary text-primary h3-body1-medium hidden h-[36px] w-fit rounded-[24px] px-[16px] py-[8px] leading-[12px] font-medium lg:flex lg:leading-[24px] xl:h-[36px] 2xl:h-[48px]"
        >
          View Details
        </Button>
        <Button
          variant="ghost"
          onClick={handleViewDetailsClick}
          className="bg-secondary-lime font-secondary h5-body3-medium text-primary flex w-fit rounded-[24px] px-[16px] leading-[12px] font-medium lg:hidden lg:h-[28px] lg:py-[2px] xl:h-[28px] 2xl:h-[36px] 2xl:py-[8px]"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default EventCard;
