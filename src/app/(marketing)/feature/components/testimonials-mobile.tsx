'use client';

import React, { useCallback, useEffect } from 'react';

import Image from 'next/image';

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { getImageUrl } from '@/lib/utils';
import { sendGTMEvent, GTM_EVENTS } from '@/lib/tracking';

type Props = {};

interface TestimonialData {
  quote: string;
  author: string;
  subtitle: string;
  avatar: string;
  icon: string;
}

const TestimonialsMobile = (props: Props) => {
  const [api, setApi] = React.useState<CarouselApi>();



  const testimonials: TestimonialData[] = [
    {
      quote:
        'Purus maecenas quis elit eu, aliquet. Tellus porttitor ut sollicitudin sit non fringilla. Quam nunc volutpat senectus neque eget amet pharetra, euismod. Tempus, nunc, molestie imperdiet curabitur commodo euismod.',
      author: 'Jane Cooper',
      subtitle: '10KWh',
      avatar: 'marketing/feature/thumbnail.png',
      icon: 'marketing/feature/thunderstorm.svg',
    },
    {
      quote:
        'Amazing platform that helped us build our community effortlessly. The tools are intuitive and the support is excellent. Highly recommend for any creator looking to monetize their content.',
      author: 'John Smith',
      subtitle: '5KWh',
      avatar: 'marketing/feature/thumbnail.png',
      icon: 'marketing/feature/thunderstorm.svg',
    },
    {
      quote:
        'The best investment we made for our business. CapCons helped us connect with our audience in ways we never thought possible. The engagement rates have increased significantly.',
      author: 'Sarah Johnson',
      subtitle: '15KWh',
      avatar: 'marketing/feature/thumbnail.png',
      icon: 'marketing/feature/thunderstorm.svg',
    },
    {
      quote:
        "Incredible features and seamless user experience. Our community loves the platform and we've seen tremendous growth since we started using CapCons for our events and courses.",
      author: 'Mike Wilson',
      subtitle: '8KWh',
      avatar: 'marketing/feature/thumbnail.png',
      icon: 'marketing/feature/thunderstorm.svg',
    },
    {
      quote:
        'Game changer for content creators! The monetization tools are powerful and the community building features are exactly what we needed to scale our business.',
      author: 'Emily Davis',
      subtitle: '12KWh',
      avatar: 'marketing/feature/thumbnail.png',
      icon: 'marketing/feature/thunderstorm.svg',
    },
  ];

  // Duplicate testimonials for infinite effect
  const infiniteTestimonials = [...testimonials, ...testimonials];

  const scrollNext = useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      scrollNext();
    }, 4000); // Auto-scroll every 4 seconds

    return () => clearInterval(interval);
  }, [api, scrollNext]);

  return (
    <div className="bg-primary-blue-gem p-[16px] py-[24px]">
      <div className="flex flex-col gap-[16px]">
        <h3 className="h1-heading-bold font-primary text-secondary-lime text-center leading-[28px]">
          Testimonials
        </h3>
        <p className="h3-body1-medium leading-[18px] text-white">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
            slidesToScroll: 1,
            skipSnaps: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2">
            {infiniteTestimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="basis-auto pl-2">
                <TestimonialCard testimonial={testimonial} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <Image
        src={getImageUrl('marketing/feature/magic-group-mobile.png')}
        alt="arrow right"
        width={376}
        height={201}
        className='mt-2'
      />
    </div>
  );
};

export default TestimonialsMobile;

const TestimonialCard = ({ testimonial }: { testimonial: TestimonialData }) => {
  return (
    <div className="flex h-[320px] w-[173px] flex-col items-start rounded-lg bg-white p-[27px]">
      <Image
        src={getImageUrl(testimonial.icon)}
        alt="testimonial icon"
        width={24}
        height={24}
      />
      <p className="font-secondary h4-body2-regular mt-[12px] flex-1 text-left leading-[16px] text-[#0F172A]">
        {testimonial.quote}
      </p>
      <div className="mt-[12px] flex w-full items-center gap-[10px]">
        <Image
          src={getImageUrl(testimonial.avatar)}
          alt={`${testimonial.author} avatar`}
          height={31}
          width={31}
        />
        <div className="flex flex-col">
          <span className="font-secondary text-[12px] leading-[15.4px] font-medium text-[#0F172A]">
            {testimonial.author}
          </span>
          <span className="font-secondary text-[6.85px] leading-[8.563px] font-light text-[#475569]">
            {testimonial.subtitle}
          </span>
        </div>
      </div>
    </div>
  );
};
