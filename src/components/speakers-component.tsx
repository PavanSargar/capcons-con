import React from 'react';

import Image from 'next/image';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

import { getImageUrl } from '@/lib/utils';

export type Speaker = {
  id: number;
  name: string;
  profession: string;
  image?: string;
};

type SpeakersProps = {
  speakers?: Speaker[];
  type?: 'slider' | 'primary';
  title?: string;
  className?: string;
};

const SpeakersComponent = ({
  speakers = [
    { id: 1, name: 'Name Surname', profession: 'Profession' },
    { id: 2, name: 'Name Surname', profession: 'Profession' },
    { id: 3, name: 'Name Surname', profession: 'Profession' },
    { id: 4, name: 'Name Surname', profession: 'Profession' },
  ],
  type = 'slider',
  title = 'Speakers',
  className = '',
}: SpeakersProps) => {
  return (
    <div className={className}>
      {/* <h2 className="font-secondary text-primary h2-subheading-bold mb-6 hidden leading-[20px] font-bold! lg:block lg:leading-[40px]">
        {title}
      </h2>
      <h2 className="font-secondary text-primary h2-subheading-bold mb-3 lg:mb-6 leading-[20px] lg:leading-[40px]">
      {title}
      </h2> */}

      {type === 'slider' ? (
        <>
          {/* Mobile Carousel for slider type */}
          <div className="lg:hidden">
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="mx-auto w-full max-w-sm"
            >
              <CarouselContent className="-ml-2">
                {speakers.map((speaker) => (
                  <CarouselItem key={speaker.id} className="basis-auto pl-2">
                    <SpeakerCard speaker={speaker} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>

          {/* Desktop normal layout for slider type */}
          <div className="hidden flex-wrap gap-8 lg:flex">
            {speakers.map((speaker) => (
              <SpeakerCard key={speaker.id} speaker={speaker} />
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Primary type - Mobile: flex-col, Desktop: flex-row */}
          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:gap-8">
            {speakers.map((speaker) => (
              <SpeakerCard key={speaker.id} speaker={speaker} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SpeakersComponent;

const SpeakerCard = ({ speaker }: { speaker: Speaker }) => (
  <div className="flex items-center gap-4 text-left">
    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gray-300">
      <Image
        src={speaker.image || getImageUrl('marketing/blogs/dummy-avatar.png')}
        alt={speaker.name}
        className="h-full w-full rounded-full object-cover"
        height={64}
        width={64}
      />
    </div>
    <div className="flex flex-col">
      <h3 className="font-secondary hidden lg:block text-primary mb-1 h3-body1-medium">
        {speaker.name}
      </h3>
      <h3 className="font-secondary text-primary h5-body3-medium mb-1 block leading-[20px] font-bold! lg:hidden lg:text-[32px] lg:leading-[40px]">
        {speaker.name}
      </h3>
      <p className="font-secondary hidden lg:block text-primary h5-body3-medium font-normal ">
        {speaker.profession}
      </p>
      <p className="font-secondary block lg:hidden text-primary h7-extra-small-regular font-normal">
        {speaker.profession}
      </p>
    </div>
  </div>
);
