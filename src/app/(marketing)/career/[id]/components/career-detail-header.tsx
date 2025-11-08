'use client';

import React, { useState } from 'react';

import Image from 'next/image';

import { MapPin } from 'lucide-react';

import SharePopup from '@/components/share-popup';
import { Button } from '@/components/ui/button';

import { Job } from '@/lib/api/types';
import { getImageUrl } from '@/lib/utils';

import { Bookmark, Share } from '@/assets/icons';

interface Props {
  job: Job;
}

const CareerDetailHeader = ({ job }: Props) => {
  const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);

  const handleShareClick = () => {
    setIsSharePopupOpen(true);
  };

  const handleCloseSharePopup = () => {
    setIsSharePopupOpen(false);
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = job?.title
    ? `${job.title} - Job Opportunity at CapCons`
    : 'Job Opportunity at CapCons';

  return (
    <div className="bg-[#39089D] px-4 py-[25px] md:px-[100px] md:py-[50px]">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-[17px] lg:items-center">
          <Image
            src={getImageUrl('marketing/career/1%209.png')}
            alt="career-detail-logo"
            width={119}
            height={123}
            className="h-[40px] w-[40px] flex-shrink-0 lg:h-[123px] lg:w-[119px]"
          />
          <div className="flex flex-col gap-1 lg:gap-[12px] 2xl:gap-[16px]">
            <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-[16px]">
              <h2 className="font-secondary h1-heading-bold hidden text-[#F5F5F5] lg:block">
                {job?.title || 'Job Title'}
              </h2>
              <h2 className="font-secondary text-left text-[14px] text-[#F5F5F5] lg:hidden">
                {job?.title || 'Job Title'}
              </h2>
              <span className="font-secondary h2-subheading-bold hidden items-center gap-1 leading-[30px] text-[#F5F5F5] lg:flex">
                <MapPin />
                {job?.location || 'Location'}
              </span>
              <span className="font-secondary text-[10px] flex items-center gap-1 leading-[30px] text-[#F5F5F5] lg:hidden">
                <MapPin className="h-[14px] w-[14px] lg:h-[16px] lg:w-[16px]" />
                {job?.location || 'Location'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1 lg:gap-4">
              <span className="font-secondary h3-body1-medium hidden h-[45px] items-center justify-center gap-2 rounded-[20px] bg-white/20 px-2 py-1 text-center leading-6 font-medium text-[#F5F5F5] lg:flex lg:px-4 lg:py-2">
                {job?.jobType || 'Job Type'}
              </span>
              <span className="font-secondary h5-body3-light flex h-[20px] items-center justify-center gap-2 rounded-[20px] bg-white/20 px-2 py-1 text-center leading-[12px] text-[#F5F5F5] lg:hidden lg:px-4 lg:py-2">
                {job?.jobType || 'Job Type'}
              </span>
              <span className="font-secondary h3-body1-medium hidden h-[45px] items-center justify-center gap-2 rounded-[20px] bg-white/20 px-2 py-1 text-center leading-6 font-medium text-[#F5F5F5] lg:flex lg:px-4 lg:py-2">
                {job?.workMode || 'Work Mode'}
              </span>
              <span className="font-secondary h5-body3-light flex h-[20px] items-center justify-center gap-2 rounded-[20px] bg-white/20 px-2 py-1 text-center leading-6 font-medium text-[#F5F5F5] lg:hidden lg:px-4 lg:py-2">
                {job?.workMode || 'Work Mode'}
              </span>
              <span className="font-secondary h3-body1-medium hidden h-[45px] items-center justify-center gap-2 rounded-[20px] bg-white/20 px-2 py-1 text-center leading-6 font-medium text-[#F5F5F5] lg:flex lg:px-4 lg:py-2">
                {job?.jobTimings?.start && job?.jobTimings?.end
                  ? `${job.jobTimings.start} - ${job.jobTimings.end}`
                  : 'Timings'}
              </span>
              <span className="font-secondary h5-body3-light flex h-[20px] items-center justify-center gap-2 rounded-[20px] bg-white/20 px-2 py-1 text-center leading-6 font-medium text-[#F5F5F5] lg:hidden lg:px-4 lg:py-2">
                {job?.jobTimings?.start && job?.jobTimings?.end
                  ? `${job.jobTimings.start} - ${job.jobTimings.end}`
                  : 'Timings'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center w-full justify-center lg:w-auto lg:justify-normal gap-4 self-start md:self-center">
          <Button className="font-secondary h3-body1-medium flex items-center justify-center gap-2 rounded-[30px] bg-[#A7FC00] px-6 py-[10px] text-[20px] leading-6 font-medium text-[#2E134D] hover:bg-[#A7FC00]/90 lg:h-[44px] lg:w-[150px] xl:h-[48px] xl:w-[170px] 2xl:h-[54px] 2xl:w-[190px]">
            Apply Now
          </Button>
          <div className="hidden items-center gap-2 lg:flex">
            {/* <button className="rounded-lg p-2 transition-colors hover:bg-white/10">
              <Bookmark
                width={32}
                height={32}
                color="#FFFFFF"
                className="lg:h-8 lg:w-8 xl:h-10 xl:w-10 2xl:h-[50px] 2xl:w-[50px]"
              />
            </button> */}
            <button
              onClick={handleShareClick}
              className="rounded-lg p-2 transition-colors hover:bg-white/10"
            >
              <Share
                width={32}
                height={32}
                color="#FFFFFF"
                className="lg:h-8 lg:w-8 xl:h-10 xl:w-10 2xl:h-[50px] 2xl:w-[50px]"
              />
            </button>
          </div>
        </div>
        
      </div>

      <SharePopup
        isOpen={isSharePopupOpen}
        onClose={handleCloseSharePopup}
        title={shareTitle}
        url={shareUrl}
      />
    </div>
  );
};

export default CareerDetailHeader;
