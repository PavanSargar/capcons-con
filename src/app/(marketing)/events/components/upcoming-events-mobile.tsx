import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';

import { type Event as EventType } from '@/lib/api';
import { formatEventDateMobile } from '@/lib/helpers';

interface UpcomingEventsMobileProps {
  events?: EventType[];
}

const UpcomingEventsMobile = ({ events = [] }: UpcomingEventsMobileProps) => {
  const mobileEvents = events.slice(0, 4);

  return (
    <div className="flex flex-col gap-[24px]">
      <h2 className="font-primary text-center text-[16px] leading-5 font-bold text-[#2E134D]">
        Upcoming Events
      </h2>
      <div className="grid grid-cols-2 gap-[12px]">
        {mobileEvents.map((event, index) => {
          const isLastItemInOddList = mobileEvents.length % 2 === 1 && index === mobileEvents.length - 1;
          
          return (
            <Link 
              key={event?._id || index} 
              href={`/events/${event?._id}`}
              className={isLastItemInOddList ? "col-span-2" : ""}
            >
              <EventCard event={event} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

interface EventCardProps {
  event?: EventType;
}

const EventCard = ({ event }: EventCardProps) => {
  // Use event data or fallback to default
  const eventData = event
    ? {
        image:
          event.banner_image || '/marketing/events/upcoming-event-layer.png',
        date: formatEventDateMobile(event.schedule_time),
        price: event.offer_price || event.price ? 'Paid' : 'Free',
        title: event.title,
      }
    : {
        image: '/marketing/events/upcoming-event-layer.png',
        date: "Sat, 22 Mar'24",
        price: 'Free',
        title: 'Event',
      };

  return (
    <div className="relative h-[160px] w-full overflow-hidden rounded-[16px]">
      <Image
        src={eventData.image}
        alt={eventData.title}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute right-0 bottom-0 left-0 p-[12px] text-white">
        <div className="mb-[8px] flex items-center justify-between">
          <span className="font-secondary text-[10px] leading-3 font-medium">
            {eventData.date}
          </span>
          <Badge className="bg-secondary-orange font-secondary h-auto rounded-[4px] border-none px-[6px] py-[2px] text-[8px] leading-[10px] font-normal">
            {eventData.price}
          </Badge>
        </div>
        <h3 className="font-secondary line-clamp-2 text-[12px] leading-[14px] font-semibold">
          {eventData.title}
        </h3>
      </div>
    </div>
  );
};

export default UpcomingEventsMobile;
