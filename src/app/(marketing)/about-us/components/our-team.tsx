'use client';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { cn, getImageUrl } from '@/lib/utils';

type Props = {};

// Teams data array
const teams = [
  {
    id: 1,
    name: 'Varun Chandra',
    role: 'CEO',
    image: 'marketing/about-us/varun.png',
    variant: 'outlined' as const,
    color: '#19C0B6', // Default teal for Varun
    linkedinUrl: 'https://www.linkedin.com/in/capcons/',
  },
  {
    id: 2,
    name: 'Satyam Singh',
    role: 'Product',
    image: 'marketing/satyam.webp',
    variant: 'filled' as const,
    color: '#7D64FC', // Purple
    linkedinUrl: 'https://www.linkedin.com/in/satyam-singh-493a0213b/',
  },
  {
    id: 3,
    name: 'Arundhati Mitra',
    role: 'Design',
    image: 'marketing/about-us/Arundhati.png',
    variant: 'outlined' as const,
    color: '#C6F806', // Lime green
    linkedinUrl: 'https://www.linkedin.com/in/arundhati-mitra-07/',
  },
  {
    id: 4,
    name: 'Vipin Bhati',
    role: 'Product',
    image: 'marketing/vipin.webp',
    variant: 'filled' as const,
    color: '#224193', // Dark blue
    linkedinUrl: 'https://www.linkedin.com/in/vipin-bhati-6a18781b7/',
  },
  {
    id: 5,
    name: 'Eshan Srivastava',
    role: 'Product',
    image: 'marketing/about-us/eshan.png',
    variant: 'outlined' as const,
    color: '#B46CF4', // Light purple
    linkedinUrl: 'https://www.linkedin.com/in/eshan-srivastava-08a352247/',
  },

  {
    id: 6,
    name: 'Pawan Sargar',
    role: 'Frontend',
    image: 'marketing/pavan.webp',
    variant: 'filled' as const,
    color: '#59BDB5', // Dark blue
    linkedinUrl: 'https://www.linkedin.com/in/pavan-sargar/',
  },
];

const OurTeam = (props: Props) => {
  return (
    <div className="mt-8 lg:mt-[100px] p-[16px] lg:px-[180px] lg:py-0 2xl:px-[250px]">
      <div className="flex items-start justify-between gap-[120px] lg:items-center lg:gap-[200px] xl:gap-[260px]">
        <div className="relative flex flex-col gap-[12px] text-left">
          <h2 className="font-primary lg:text-primary mb-4 flex flex-col gap-3 text-[20px] leading-[30px] font-bold text-[#2E134D] lg:gap-4 lg:text-[40px] lg:leading-[48px]">
            <span className="text-light-text-1"> Our</span>
            <div className="flex w-[100px] items-center justify-center rounded-[34px] border-[1px] border-white bg-[#FF6906] p-[3px] lg:w-[199px] lg:bg-[#FF9C00]">
              <div className="flex h-[39px] w-[90px] items-center justify-center rounded-[34px] border-[1.5px] border-dashed stroke-white [-webkit-text-stroke-color:white] lg:w-[199px] lg:border-[2px]">
                <span className="text-center text-[25px] leading-[131%] text-white lg:text-[32px]">
                  Team
                </span>
              </div>
            </div>
          </h2>
          <Image
            src={getImageUrl('marketing/about-us/pointing-arrow.svg')}
            alt="team-strip"
            width={1000}
            height={100}
            className="absolute -top-1 -right-12 lg:-top-4 lg:-right-30 lg:rotate-[12.177deg]"
          />
        </div>
        <div className="">
          <h1 className="font-primary text-light-text-1 3xl:text-[32px] mb-4 text-[14px] leading-[14px] font-bold lg:text-[28px] lg:leading-[40px]">
            Meet our team of{' '}
            <span className="text-[#FF9C00]">creators, designers, geeks</span>{' '}
            and world-class{' '}
            <span className="text-[#FF9C00]">problem solvers</span>.
          </h1>
          <p className="font-primary 3xl:text-[24px] hidden text-[14px] leading-[14px] font-bold text-[#2E134D] lg:block lg:text-[20px] lg:leading-[30px]">
            To create meaning for our customers, it takes an energetic group of
            passionate operators. Get to know the people leading the way at
            CapCons.
          </p>
        </div>
      </div>
      <span className="mb-4 block lg:hidden">
        <p className="font-primary text-[12px] leading-[14px] font-normal text-[#400E4D]">
          To create meaning for our customers, it takes an energetic group of
          passionate operators. Get to know the people leading the way at
          CapCons.
        </p>
      </span>

      <div className="flex flex-col gap-4 lg:mt-12 lg:gap-6 xl:mt-16 xl:gap-8">
        {/* Mobile layout - 2 cards per row */}
        <div className="flex flex-col gap-4 lg:gap-6 xl:hidden">
          {/* First row - 2 cards */}
          <div className="flex items-center justify-center gap-4 lg:gap-6">
            {teams?.slice(0, 2).map((member) => (
              <TeamCard key={member.id} {...member} />
            ))}
          </div>

          {/* Second row - 2 cards */}
          <div className="flex items-center justify-center gap-4 lg:gap-6">
            {teams?.slice(2, 4).map((member) => (
              <TeamCard key={member.id} {...member} />
            ))}
          </div>

          {/* Third row - 2 cards */}
          <div className="flex items-center justify-center gap-4 lg:gap-6">
            {teams?.slice(4, 6).map((member) => (
              <TeamCard key={member.id} {...member} />
            ))}
          </div>
        </div>

        {/* XL+ layout - 3 cards in first row, 2 in second */}
        <div className="hidden xl:flex xl:flex-col xl:gap-8">
          {/* First row - 3 cards */}
          <div className="flex items-center justify-center gap-8">
            {teams?.slice(0, 3).map((member) => (
              <TeamCard key={member.id} {...member} />
            ))}
          </div>

          {/* Second row - 2 cards */}
          <div className="flex items-center justify-center gap-8">
            {teams?.slice(3, 6).map((member) => (
              <TeamCard key={member.id} {...member} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 lg:mt-12 xl:mt-16">
      <p className="font-primary hidden text-center text-[24px] leading-[30px] font-bold text-[#400E4D] lg:block">
          Be a part of something that creates meaning for you and our team,
          <br />
          if you believe and driven towards our vision & mission.
        </p>
        <p className="font-primary mt-4 block text-center text-[12px] leading-[14px] font-normal text-[#400E4D] lg:hidden">
          Be a part of something that creates meaning for you and our team, if
          you believe and driven towards our vision & mission.
        </p>

        <Link className='cursor-pointer' href="/career">
          <button className="flex cursor-pointer items-center justify-center gap-2 rounded-[24px] bg-[#39089D] px-6 py-[10px]">
            <span className="font-secondary text-center text-[12px] leading-[24px] font-medium text-[#F5F5F5] lg:text-[20px]">
              Join the team
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default OurTeam;

interface TeamCardProps {
  id: number;
  name: string;
  role: string;
  image: string;
  variant: 'filled' | 'outlined';
  color: string;
  linkedinUrl: string;
}

const TeamCard = (props: TeamCardProps) => {
  const { name, role, image, variant, color, linkedinUrl } = props;
  const imageUrl = getImageUrl(image);

  return (
    <div className="3xl:h-[361px] 3xl:w-[361px] relative flex h-[170px] w-[170px] flex-col items-center gap-4 overflow-hidden rounded-full lg:h-[300px] lg:w-[300px]">
      <Link 
        href={linkedinUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block"
      >
        <div
          className={`group 3xl:h-[361px] 3xl:w-[361px] h-[170px] w-[170px] cursor-pointer overflow-hidden rounded-full lg:h-[300px] lg:w-[300px] ${
            variant === 'filled'
              ? 'border-2'
              : 'border-[10px] bg-white md:border-[18px]'
          } `}
          style={{
            borderColor: color,
            backgroundColor: variant === 'filled' ? color : undefined,
          }}
        >
        <Image
          src={imageUrl}
          alt={name}
          width={300}
          height={300}
          className={cn(
            'absolute top-5 bottom-0 h-full w-full object-contain object-center',
            name === 'Eshan Srivastava' && 'right-[-2.2rem]',
            name === 'Satyam Singh' && 'right-[-2rem] bottom-[5rem] h-[120%] w-[600px]!',
            name === 'Vipin Bhati' && 'right-[-2rem] bottom-[5rem] h-[120%] w-[600px]!',
            name === 'Pawan Sargar' && ' right-[-2.5rem] lg:right-[-4rem] bottom-[5rem]',
          )} 
        />

        <div
          className={cn(
            'absolute top-2/5 left-5 z-10 -translate-y-1/2 transform lg:left-10'
          )}
        >
          <div>
            <div className="flex flex-col">
              <h3
                className={`font-primary text-[14px] font-bold text-wrap lg:text-[18px] 2xl:text-[20px] 3xl:text-[24px] ${
                  variant === 'filled' ? 'text-[#FBFBFB]' : 'text-[#2C1B3D]'
                }`}
              >
                {name?.split(' ')[0]}
              </h3>
              <h3
                className={`font-primary mt-[-6px] text-[14px] font-bold text-wrap lg:text-[18px] 2xl:text-[20px] 3xl:text-[24px] ${
                  variant === 'filled' ? 'text-[#FBFBFB]' : 'text-[#2C1B3D]'
                }`}
              >
                {name?.split(' ')[1]}
              </h3>
            </div>
            <p
              className={`font-[Montserrat] text-[12px] leading-[20px] font-normal lg:text-[16px] 2xl:text-[18px] 3xl:text-[20px] ${
                variant === 'filled' ? 'text-[#FBFBFB]' : 'text-[#2C1B3D]'
              }`}
            >
              {role}
            </p>
          </div>
        </div>
        </div>
      </Link>
    </div>
  );
};
