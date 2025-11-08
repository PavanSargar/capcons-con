import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { type Event as EventType } from '@/lib/api';
import {
  formatEventDate,
  formatEventTime,
  formatEventType,
  getEventPrice,
  getCurrencySymbol,
} from '@/lib/helpers';
import { getImageUrl } from '@/lib/utils';

import EventDetailItem from './event-detail-item';

interface EventHeaderProps {
  highlightedEvent?: EventType;
}

const EventHeader = ({ highlightedEvent }: EventHeaderProps) => {
  // Return early if no event data
  if (!highlightedEvent?._id) {
    return null;
  }

  // Format location from address
  const formatLocation = (city?: string, country?: string): string => {
    const cityStr = city?.trim() || '';
    const countryStr = country?.trim() || '';

    if (!cityStr && !countryStr) return 'Location TBD';

    return (
      `${cityStr}, ${countryStr}`.trim().replace(/^,\s*|,\s*$/, '') ||
      'Location TBD'
    );
  };

  // Format price with currency
  const formatPrice = (
    currency?: string,
    offerPrice?: number,
    price?: number
  ): string => {
    const finalPrice = getEventPrice(offerPrice, price);
    const finalCurrency = getCurrencySymbol(currency);

    if (finalPrice === 0) return 'Free';

    return `${finalCurrency} ${finalPrice}.00`;
  };

  const eventDetails = {
    category: formatEventType(highlightedEvent?.event_type),
    title: highlightedEvent?.title || 'Event Title',
    date: formatEventDate(highlightedEvent?.schedule_time),
    time: formatEventTime(highlightedEvent?.schedule_time),
    location: formatLocation(
      highlightedEvent?.address?.city,
      highlightedEvent?.address?.country
    ),
    price: formatPrice(
      highlightedEvent?.currency,
      highlightedEvent?.offer_price,
      highlightedEvent?.price
    ),
    image:
      highlightedEvent?.banner_image ||
      getImageUrl('marketing/blogs/blog-featured-img.png'),
    imageAlt: highlightedEvent?.title || 'Event Image',
  };

  return (
    <Link href={`/events/${highlightedEvent?._id}`}>
      <div className="relative my-[24px] w-full rounded-[24px] lg:my-0">
        <div className="relative h-[456px] w-full overflow-hidden rounded-[24px] lg:h-[600px]">
          <Image
            src={eventDetails?.image}
            alt={eventDetails?.imageAlt}
            fill
            className="rounded-[24px] object-cover"
            priority
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(181, 156, 100, 0.15) 0%, rgba(34, 34, 34, 0.49) 80%)',
            }}
          />

          <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-12">
            <div className="space-y-6 lg:space-y-8">
              <div className="space-y-3">
                <div className="flex justify-start">
                  <Badge className="bg-secondary-orange font-secondary text-primary h5-body3-regular h-[24px] w-fit flex-shrink-0 items-center justify-center gap-[10px] rounded-[8px] border-none px-[16px] py-[6px] leading-5 font-normal lg:flex xl:h-6 2xl:px-6 2xl:h-8 lg:w-[98px] lg:px-5 lg:py-[10px]">
                    {eventDetails.category}
                  </Badge>
                </div>

                <h1 className="font-secondary lg:font-primary h0-marketing-heading-bold hidden leading-[18px] font-bold text-white lg:block lg:max-w-4xl lg:leading-normal">
                  {eventDetails.title}
                </h1>
                <h1 className="font-secondary lg:font-primary block leading-[18px] font-bold text-white lg:hidden">
                  {eventDetails.title}
                </h1>
              </div>

              <div className="flex h-fit w-full flex-col items-center rounded-[16px] bg-[#FFF] px-[8px] py-[16px] backdrop-blur-sm lg:h-[100px] lg:w-fit lg:flex-row lg:px-4 lg:py-6 2xl:px-6 2xl:py-8">
                <div className="flex items-center">
                  <EventDetailItem label="Date" value={eventDetails.date} />
                  <EventDetailItem label="Time" value={eventDetails.time} />
                  <EventDetailItem
                    hideBorder
                    label="Location"
                    value={eventDetails.location}
                  />
                </div>

                <div className="flex w-full items-center justify-between px-[12px] pt-[12px] lg:justify-end lg:gap-7 lg:pt-0">
                  <div>
                    <p className="font-secondary text-[16px] leading-[20px] font-bold! text-nowrap text-[#2E134D] lg:text-[24px] 2xl:text-[28px] lg:leading-normal">
                      {eventDetails.price}
                    </p>
                  </div>
                  <Button className="bg-secondary-lime  hover:bg-secondary-lime/90 font-secondary flex items-center justify-center gap-[10px] rounded-3xl border-none px-2 py-1 text-right leading-[18px] tracking-[0.32px] text-black h5-body3-medium lg:leading-5 lg:px-3 lg:py-1  2xl:px-4 2xl:py-2">
                    View Event
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventHeader;
