'use client';

import Image from 'next/image';
import Link from 'next/link';

import { getImageUrl } from '@/lib/utils';

interface ResourceMenuCardProps {
  icon: string;
  title: string;
  description: string;
}

const ResourceMenuCard = ({
  icon,
  title,
  description,
}: ResourceMenuCardProps) => {
  return (
    <div className="font-secondary flex w-full items-start gap-1 rounded-[8px] hover:bg-[#F6F6F6] lg:h-14 lg:gap-2.5 lg:p-1.5 xl:h-18 xl:gap-3.5 xl:p-2.5 2xl:h-20 2xl:gap-4 2xl:p-3">
      <Image
        src={getImageUrl(`/marketing/navbar/${icon}.svg`)}
        alt={`${title}-icon`}
        width={20}
        height={20}
        className="lg:h-4 lg:w-4 xl:h-6 xl:w-6 2xl:h-6 2xl:w-6"
      />
      <div className="flex flex-col lg:gap-0 xl:gap-0.5 2xl:gap-1">
        <span className="font-secondary font-semibold lg:text-[13px] lg:leading-[16px] xl:text-[16px] xl:leading-[20px] 2xl:text-[16px] 2xl:leading-[20px]">
          {title}
        </span>
        <span className="text-primary font-secondary lg:text-[11px] lg:leading-[13px] xl:text-[14px] xl:leading-[16px] 2xl:text-[14px] 2xl:leading-[16px]">
          {description}
        </span>
      </div>
    </div>
  );
};

const ResourcePromoSection = () => {
  return (
    <div className="flex flex-col gap-2 rounded-xl border-1 border-[#E9EAEB] bg-[#FAFAFA] lg:h-fit lg:w-[240px] lg:gap-2.5 lg:px-3 lg:py-4 xl:h-[310px] xl:w-[290px] xl:gap-3.5 xl:px-5 xl:py-6 2xl:h-[328px] 2xl:w-[318px] 2xl:gap-4 2xl:px-5 2xl:py-6">
      <Image
        src={getImageUrl('marketing/mega-menu-1.png')}
        alt="resource-mega-menu-1"
        width={278}
        height={160}
        className="w-full object-cover lg:h-full 2xl:h-[160px]"
      />
      <div className="flex flex-col lg:gap-1 xl:gap-1.5 2xl:gap-2">
        <span className="text-primary font-secondary font-semibold lg:text-[13px] lg:leading-[16px] xl:text-[16px] xl:leading-[20px] 2xl:text-[16px] 2xl:leading-[20px]">
          StormNorms - D2C Incubator
        </span>
        <span className="text-primary font-secondary lg:text-[11px] lg:leading-[13px] xl:text-[14px] xl:leading-[16px] 2xl:text-[14px] 2xl:leading-[16px]">
          StormNorms fuels founders with capital, community, and scale
        </span>
      </div>
    </div>
  );
};

interface ResourceMenuContentProps {
  onClose?: () => void;
}

const ResourceMenuContent = ({ onClose }: ResourceMenuContentProps) => {
  const menuItems = [
    {
      icon: 'book',
      title: 'Blog',
      description: 'The latest industry news, updates and info.',
      href: '/blogs',
    },
    {
      icon: 'play-circle',
      title: 'Videos',
      description: 'Watch tutorials and product demonstrations.',
      href: '/videos',
    },
    {
      icon: 'zap',
      title: 'Events',
      description: 'Join our upcoming events and webinars.',
      href: '/events',
    },
  ];

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white md:grid md:grid-cols-2 md:justify-between md:shadow-xl lg:gap-3 xl:gap-4.5 2xl:gap-5">
      <div className="flex flex-col gap-2 p-2 lg:gap-3 lg:px-[12px] lg:py-[16px] xl:gap-4.5 xl:px-[20px] xl:py-[24px] 2xl:gap-5">
        {menuItems.map((item, index) => (
          <Link
            className=""
            href={item.href}
            key={index}
            onClick={() => onClose && onClose()}
          >
            <ResourceMenuCard
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          </Link>
        ))}
      </div>
      <Link
        target="_blank"
        href="https://stormnorms.com/"
        className="flex justify-end p-2"
        rel="nofollow"
      >
        <ResourcePromoSection />
      </Link>
    </div>
  );
};

export default ResourceMenuContent;
