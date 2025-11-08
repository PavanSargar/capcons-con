import React from 'react';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import CommentBox from '@/app/(marketing)/blogs/[slug]/components/comment-box';

import { eventApi } from '@/lib/api/handlers/marketing/events';
import {
  getEventPrice,
  transformAgendaToString,
  transformApiAddressToEventAddress,
} from '@/lib/helpers';
import { getEventJsonLd } from '@/lib/utils';

// export const  dynamic = '';

const UpcomingEvents = dynamic(() => import('../components/upcoming-events'));
const EventDescription = dynamic(() => import('./components/event-description'));
const EventDetailHeader = dynamic(() => import('./components/event-detail-header'));
const EventSidebar = dynamic(() => import('./components/event-sidebar'));
const InterestedCardComponent = dynamic(() => import('./components/interested-event-card'));

interface EventDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

const EventDetail = async ({ params }: EventDetailProps) => {
  const { slug } = await params;
  
  try {
    const { event } = await eventApi.getEventById(slug);
    
    if (!event) {
      notFound();
    }

    const transformedAgenda = transformAgendaToString(event?.agenda);
    const transformedAddress = transformApiAddressToEventAddress(event?.address);
    const eventPrice = getEventPrice(event?.offer_price, event?.price);
    const structuredData = getEventJsonLd(event, slug);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <main className="px-[16px] py-[36px] lg:flex lg:flex-col lg:gap-y-[50px] lg:px-[20px] lg:py-[50px] xl:px-[50px] 2xl:px-[100px]">
          <div className="mb-[24px] block lg:hidden">
            <EventSidebar
              event={event}
              startTime={event.schedule_time}
              price={eventPrice}
              currency={event.currency}
            />
          </div>
          <article className="w-full lg:flex lg:gap-x-[36px]">
            <div className="flex flex-col gap-[36px] lg:flex-1">
              <EventDetailHeader
                event={event}
                title={event.title}
                bannerImage={event.banner_image}
                mode={event.mode}
                scheduleTime={event.schedule_time}
                organizer={event.organizer}
                address={transformedAddress}
              />
              <EventDescription
                speakers={event.speakers}
                description={event.description}
                agenda={transformedAgenda}
                speakersType="slider"
              />
              <InterestedCardComponent />
              <CommentBox />
            </div>
            <aside className="hidden lg:flex lg:w-fit lg:flex-shrink-0 lg:flex-col lg:gap-6 2xl:w-fit">
              <EventSidebar
                event={event}
                startTime={event.schedule_time}
                price={eventPrice}
                currency={event.currency}
              />
            </aside>
          </article>
          <UpcomingEvents isShowFilter={false} />
        </main>
      </>
    );
  } catch (error) {
    console.error('Error fetching event:', error);
    notFound();
  }
};

export default EventDetail;