'use client';

import React, { useCallback, useEffect, useState } from 'react';

import LoadingSpinner from '@/components/loading-spinner';

import { eventApi, type Event as EventType } from '@/lib/api';

import EventHeader from './event-header';
import UpcomingEvents from './upcoming-events';
import UpcomingEventsMobile from './upcoming-events-mobile';

interface EventContentProps {
  initialLength?: number;
  mobileEventsCount?: number;
}

const EventContent = ({
  initialLength = 10,
  mobileEventsCount = 4,
}: EventContentProps) => {
  const [upcomingEvents, setUpcomingEvents] = useState<EventType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const highlightedEvents = upcomingEvents?.filter(
    (event) => event?.is_highlight
  );

  const featuredEvent =
    highlightedEvents?.length > 0 ? highlightedEvents[0] : upcomingEvents?.[0];

  const nonHighlightedEvents = upcomingEvents?.filter(
    (event) => !event?.is_highlight
  );

  const fetchEventsData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
      }

      const upcomingResponse = await eventApi.getEvents({
        page: 1,
        length: initialLength,
        active: true,
      });

      setUpcomingEvents(upcomingResponse.events || []);
    } catch (error) {
      console.error('Error fetching events:', error);
      setError(
        `Failed to load events: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    } finally {
      setIsLoading(false);
    }
  }, [initialLength]);

  useEffect(() => {
    fetchEventsData();
  }, [fetchEventsData]);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!upcomingEvents || upcomingEvents.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">No upcoming events found.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {featuredEvent && <EventHeader highlightedEvent={featuredEvent} />}

      <UpcomingEvents
        initialEvents={
          nonHighlightedEvents?.length > 0
            ? nonHighlightedEvents
            : upcomingEvents
        }
      />

      <div className="mt-[48px] block lg:hidden">
        <UpcomingEventsMobile
          events={upcomingEvents.slice(0, mobileEventsCount)}
        />
      </div>
    </>
  );
};

export default EventContent;
