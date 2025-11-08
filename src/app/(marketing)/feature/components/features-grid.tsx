import React from 'react';

import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

type Props = {};

const FeaturesGrid = (props: Props) => {
  return (
    <div className="">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:grid-rows-3 lg:gap-6">
        <div className="lg:col-start-1 lg:row-start-1">
          <FeatureCard
            variant="single"
            title="Circles"
            description="Private, focused spaces for discussions, niche interests, and VIP groups—designed for deeper connections."
          />
        </div>
        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-2">
          <FeatureCard
            className="-mt-2! lg:mt-0!"
            variant="card"
            img={getImageUrl('marketing/feature/courses-1.png')}
            title="Courses"
            description="Create and sell self-paced or live courses, providing value while fostering learning-driven engagement."
          />
        </div>
        <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <FeatureCard
            variant="card-vertical"
            img={getImageUrl('marketing/feature/livestream-1.png')}
            title="Livestream"
            description="Go live with your audience, host interactive sessions, Q&As, and exclusive broadcasts—all within your community."
          />
        </div>
        <div className="lg:col-start-3 lg:row-start-1 lg:mb-10">
          <FeatureCard
            variant="single"
            title="Events"
            description="Host and manage virtual or in-person events to engage your community in real-time, from workshops to exclusive meetups."
          />
        </div>
        <div className="lg:col-start-3 lg:row-start-2">
          <FeatureCard
            className="mt-0 lg:mt-6"
            variant="single"
            title="Feed"
            description="Algorithm-free space where content reaches your audience directly—ensuring meaningful engagement."
          />
        </div>
        <div className="lg:col-start-4 lg:row-span-2 lg:row-start-1">
          <FeatureCard
            variant="card"
            img={getImageUrl('marketing/feature/monetization-change.png')}
            title="Monetization"
            description="Earn through subscriptions, product sales, paid content, and brand collaborations—your revenue, your rules."
          />
        </div>
        <div className="lg:col-span-2 lg:col-start-3 lg:row-start-3">
          <FeatureCard
            className="lg:mt-6"
            variant="card-horizontal"
            img={getImageUrl('marketing/feature/analytics-1.png')}
            title="Analytics"
            description="Get real-time insights into engagement, growth, and monetization to optimize your strategy and scale effectively."
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturesGrid;

interface FeatureCardProps {
  title?: string;
  description?: string;
  img?: string;
  variant?: 'single' | 'card' | 'card-horizontal' | 'card-vertical';
  className?: string;
}
const FeatureCard = ({
  title,
  description,
  img = '',
  variant,
  className,
}: FeatureCardProps) => {
  if (variant === 'single')
    return (
      <div
        className={`shadow-feature lg:rounded-4 flex h-fit w-full flex-col gap-[8px] rounded-[11px] bg-white p-[20px] lg:h-[162px] lg:gap-[10px] lg:p-[31px] ${className}`}
      >
        <h3 className="font-primary 3xl:text-[24px] 3xl:leading-[30px] text-[16px] leading-[20px] font-bold text-[#333] lg:text-[22px] lg:leading-[28px]">
          {title}
        </h3>
        <span className="font-secondary 3xl:text-[16px] 3xl:leading-[18px] hidden font-medium text-[#333] opacity-[0.8]! lg:block lg:text-[12px] lg:leading-[16px]">
          {description}
        </span>
        <span className="font-secondary block text-[14px] leading-[18px] font-medium text-[#333] opacity-[0.8]! lg:hidden lg:leading-[18px]">
          {description}
        </span>
      </div>
    );

  if (variant === 'card') {
    return (
      <div
        className={`lg:rounded-4 shadow-feature w-full overflow-hidden rounded-[11px] lg:h-[415px] ${className}`}
      >
        <Image
          src={img}
          alt="Circles"
          width={405}
          height={240}
          className="h-[200px] w-full object-cover lg:h-[240px] lg:rounded-t-4"
        />
        <div className=" flex h-fit w-full flex-col lg:rounded-b-4 gap-[8px] bg-white p-[20px] lg:h-[162px] lg:gap-[10px] lg:p-[31px]">
          <h3 className="font-primary 3xl:text-[24px] 3xl:leading-[30px] text-[16px] leading-[20px] font-bold text-[#333] lg:text-[22px] lg:leading-[28px]">
            {title}
          </h3>
          <span className="font-secondary 3xl:text-[16px] 3xl:leading-[18px] hidden font-medium text-[#333] opacity-[0.8]! lg:block lg:text-[12px] lg:leading-[16px]">
            {description}
          </span>
          <span className="font-secondary block text-[14px] leading-[18px] font-medium text-[#333] opacity-[0.8]! lg:hidden lg:leading-[18px]">
            {description}
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'card-horizontal') {
    return (
      <div
        className={`lg:rounded-4 shadow-feature flex h-fit w-full  overflow-hidden flex-col rounded-[11px] lg:h-[166px] lg:flex-row ${className}`}
      >
        <Image
          src={img}
          alt="Circles"
          width={311}
          height={166}
          className="h-[150px] w-full object-cover lg:h-[166px] lg:rounded-l-4!"
        />
        <div className=" lg:rounded-r-4! flex h-fit w-full flex-col gap-[8px] bg-white p-[20px] lg:h-[162px] lg:gap-[10px] lg:p-[31px]">
          <h3 className="font-primary 3xl:text-[24px] 3xl:leading-[30px] text-[16px] leading-[20px] font-bold text-[#333] lg:text-[22px] lg:leading-[28px]">
            {title}
          </h3>
          <span className="font-secondary 3xl:text-[16px] 3xl:leading-[18px] hidden font-medium text-[#333] opacity-[0.8]! lg:block lg:text-[12px] lg:leading-[16px]">
            {description}
          </span>
          <span className="font-secondary block text-[14px] leading-[18px] font-medium text-[#333] opacity-[0.8]! lg:hidden lg:leading-[18px]">
            {description}
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'card-vertical') {
    return (
      <div
        className={`lg:rounded-4 shadow-feature w-full overflow-hidden  rounded-[11px] lg:h-[640px]! ${className}`}
      >
        <Image
          src={img}
          alt="Circles"
          width={405}
          height={458}
          className="lg:rounded-t-4! h-[200px] w-full object-cover lg:h-[458px]"
        />
        <div className=" lg:rounded-b-4! flex h-fit flex-col gap-[8px] bg-white p-[20px] lg:h-[162px] lg:gap-[10px] lg:p-[31px]">
          <h3 className="font-primary 3xl:text-[24px] 3xl:leading-[30px] text-[16px] leading-[20px] font-bold text-[#333] lg:text-[22px] lg:leading-[28px]">
            {title}
          </h3>
          <span className="font-secondary 3xl:text-[16px] 3xl:leading-[18px] hidden font-medium text-[#333] opacity-[0.8]! lg:block lg:text-[12px] lg:leading-[16px]">
            {description}
          </span>
          <span className="font-secondary block text-[14px] leading-[18px] font-medium text-[#333] opacity-[0.8]! lg:hidden lg:leading-[18px]">
            {description}
          </span>
        </div>
      </div>
    );
  }
};
