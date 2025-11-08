'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';

import Link from 'next/link';

import LoadingSpinner from '@/components/loading-spinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { eventApi, type Event as EventType } from '@/lib/api';
import { filterFutureEvents } from '@/lib/utils';

import EventCard from './event-card';
import EventCardSkeleton from './event-card-skeleton';

interface UpcomingEventsProps {
  isShowFilter?: boolean;
  initialEvents?: EventType[];
}

const UpcomingEvents = ({
  isShowFilter = true,
  initialEvents = [],
}: UpcomingEventsProps) => {
  const futureInitialEvents = filterFutureEvents(initialEvents);

  const [events, setEvents] = useState<EventType[]>(futureInitialEvents);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentLength, setCurrentLength] = useState(3);
  const [totalEventsCount, setTotalEventsCount] = useState(0);
  const [hasInitialized, setHasInitialized] = useState(false);

  const filteredEvents = events.filter((event) => {
    if (selectedFilter === 'all') return true;
    return event.event_type.toLowerCase() === selectedFilter.toLowerCase();
  });

  const displayedEvents = filteredEvents.slice(0, currentLength);

  const fetchMoreEvents = useCallback(async (length: number, eventType?: string) => {
    try {
      setIsLoadingMore(true);

      const params: any = {
        page: 1,
        length,
        active: true,
      };

      if (eventType && eventType !== 'all') {
        params.event_type = eventType.toLowerCase();
      }

      const { events: fetchedEvents, count } = await eventApi.getEvents(params);

      const futureFetchedEvents = filterFutureEvents(fetchedEvents);

      setEvents(futureFetchedEvents);
      setTotalEventsCount(futureFetchedEvents.length);
      setCurrentLength(length);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setIsLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    if (!hasInitialized) {
      if (initialEvents.length > 0) {
        const futureEvents = filterFutureEvents(initialEvents);
        setEvents(futureEvents);
        setCurrentLength(3);
        setTotalEventsCount(futureEvents.length);
      } else {
        setIsLoading(true);
        fetchMoreEvents(3).finally(() => setIsLoading(false));
      }
      setHasInitialized(true);
    }
  }, [initialEvents, hasInitialized, fetchMoreEvents]);

  useEffect(() => {
    if (!hasInitialized) return;

    if (selectedFilter !== 'all') {
      fetchMoreEvents(currentLength, selectedFilter);
    } else {
      if (initialEvents.length > 0) {
        const futureEvents = filterFutureEvents(initialEvents);
        setEvents(futureEvents);
        setCurrentLength(3);
        setTotalEventsCount(futureEvents.length);
      } else {
        fetchMoreEvents(currentLength);
      }
    }
  }, [selectedFilter, hasInitialized, currentLength, initialEvents, fetchMoreEvents]);

  const loadMoreEvents = () => {
    const newLength = currentLength + 3;
    if (selectedFilter === 'all' && initialEvents.length > 0) {
      setCurrentLength(newLength);
    } else {
      fetchMoreEvents(newLength, selectedFilter);
    }
  };

  const filterOptions: { label: string; value: string }[] = [
    { label: 'All', value: 'all' },
    { label: 'Conference', value: 'conference' },
    { label: 'Workshop', value: 'workshop' },
    { label: 'Masterclass', value: 'masterclass' },
    { label: 'Meetup', value: 'meetup' },
  ];

  const futureInitialEventsLength = filterFutureEvents(initialEvents).length;
  const hasMoreEvents =
    displayedEvents.length <
    (selectedFilter === 'all' && initialEvents.length > 0
      ? futureInitialEventsLength
      : totalEventsCount);

  return (
    <div className="mt-[50px] flex flex-col gap-[48px] lg:gap-[36px]">
      <h3 className="text-primary font-primary h0-marketing-heading-bold hidden text-center font-bold lg:block lg:leading-normal">
        Upcoming Events
      </h3>
      <h3 className="text-primary font-primary h5-body3-regular block text-center leading-[20px] font-bold lg:hidden lg:leading-normal">
        Upcoming Events
      </h3>

      {isShowFilter && (
        <>
          <div className="hidden items-center justify-center gap-[20px] md:flex">
            {filterOptions.map((option) => (
              <Badge
                key={option.value}
                variant={
                  selectedFilter === option.value
                    ? 'filter-filled'
                    : 'filter-outline'
                }
                onClick={() => setSelectedFilter(option.value)}
                className="font-secondary cursor-pointer"
              >
                {option.label}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-center md:hidden">
            <Carousel
              opts={{
                align: 'start',
                loop: false,
              }}
              className="w-full max-w-sm"
            >
              <CarouselContent className="flex">
                {filterOptions.map((option) => (
                  <CarouselItem key={option.value} className="basis-auto">
                    <Badge
                      variant={
                        selectedFilter === option.value
                          ? 'filter-filled'
                          : 'filter-outline'
                      }
                      onClick={() => setSelectedFilter(option.value)}
                      className="font-secondary cursor-pointer whitespace-nowrap"
                    >
                      {option.label}
                    </Badge>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </>
      )}

      <div className="flex flex-col gap-[20px] lg:flex items-center justify-center lg:flex-row lg:flex-wrap">
        {isLoading ? (
          <>
            <EventCardSkeleton />
            <EventCardSkeleton />
            <EventCardSkeleton />
          </>
        ) : (
          displayedEvents?.map((event) => (
            <Link href={`/events/${event?._id}`} key={event?._id}>
              <EventCard event={event} />
            </Link>
          ))
        )}
      </div>

      {!isLoading && hasMoreEvents && (
        <div className="flex items-center justify-center">
          <Button
            onClick={loadMoreEvents}
            disabled={isLoadingMore}
            className="bg-primary-blue-gem font-secondary h-[31px] w-[110px] rounded-[24px] lg:px-[18px] 2xl:px-[24px] py-[10px] text-[12px] leading-[16px] font-semibold text-[#EBEBEB] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70 md:h-[34px] md:w-auto md:text-[20px] md:leading-[24px] md:font-medium md:text-[#F5F5F5] 2xl:h-[44px]"
          >
            {isLoadingMore ? (
              <LoadingSpinner />
            ) : (
              <span className="h3-body1-medium"> View More</span>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default UpcomingEvents;
