'use client';

import Image from 'next/image';
import React from 'react';

import { useRouter } from 'next/navigation';

import {
  BanIcon,
  MapPin,
  Pause,
  PauseCircle,
  TrendingUp,
  X,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { Job } from '@/lib/api/types';
import { getImageUrl } from '@/lib';

type JobStatus = 'open' | 'closed' | 'paused';

type Props = {
  job: Job;
  onViewDetails?: (job: Job) => void;
};

const JobCard = ({ job, onViewDetails }: Props) => {
  const router = useRouter();
  const currentStatus =
    (job.status[job.status.length - 1]?.status as JobStatus) || 'closed';

  const getStatusBadge = (status: JobStatus) => {
    switch (status) {
      case 'open':
        return (
          <Badge className="3xl:text-base font-secondary h-fit gap-2 rounded-[8px] border-none bg-[#FF9C00] py-2 3xl:px-3 lg:py-1 3xl:py-2  text-[14px] leading-5 font-medium text-[#2E134D]">
            <Image className='lg:h-[20px] lg:w-[20px] 3xl:h-[24px] 3xl:w-[24px]' src={getImageUrl('marketing/career/trending-icon.svg')} alt="active" width={24} height={24} />
            Active
          </Badge>
        );
      case 'closed':
        return (
          <Badge className="3xl:text-base font-secondary h-fit gap-2 rounded-[8px] border-none bg-[#EBEBEB] py-2 3xl:px-3 lg:py-1 3xl:py-2 text-[14px] leading-5 font-medium text-[#2E134D]">
            <BanIcon color="#2E134D" size={24} />
            Closed
          </Badge>
        );
      case 'paused':
        return (
          <Badge className="3xl:text-base font-secondary h-fit gap-2 rounded-[8px] border-none bg-[#FF9C00] py-2 3xl:px-3 lg:py-1 3xl:py-2 text-[14px] leading-5 font-medium text-[#2E134D]">
            <PauseCircle color="#2E134D" size={24} />
            Paused
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(job);
    }
    router.push(`/career/${job.id}`);
  };

  return (
    <div className="flex w-full items-center justify-between border-b border-[#E5E5E5] bg-transparent p-2 lg:p-6 lg:pt-2 2xl:p-6">
      <div className="flex flex-grow flex-col gap-1 lg:gap-3">
        <div className="flex items-center gap-1 lg:gap-4">
          <h4 className="font-primary h2-subheading-bold hidden leading-[24px] text-[#400E4D] lg:block">
            {job.title}
          </h4>
          <h4 className="font-primary h3-body1-medium block leading-[18px] text-[#400E4D] lg:hidden">
            {job.title}
          </h4>
          <span className="hidden lg:block">
            {getStatusBadge(currentStatus)}
          </span>
        </div>

        <div className="flex items-center gap-2 text-[#400E4D]">
          {/* <MapPin size={16} /> */}
          <span className="font-secondary h3-body1-medium hidden leading-[18px] lg:block">
            {job.location}
          </span>
          <span className="font-secondary h5-body3-light leading-[12px]">
            {job.location}
          </span>
        </div>
      </div>

      <div className="ml-6 flex items-center">
        <Button
          className="font-secondary h3-body1-medium hidden items-center justify-center rounded-[30px] bg-[#C6F806] px-6 py-4 text-[20px] leading-[24px] font-medium text-[#2E134D] hover:bg-[#B8E600] lg:flex lg:h-[46px] lg:w-[130px] xl:h-[50px] xl:w-[150px] 2xl:h-[56px] 2xl:w-[179px]"
          onClick={handleViewDetails}
        >
          View Details
        </Button>
        <Button
          className="font-secondary h4-body2-regular flex h-[28px] w-fit items-center justify-center rounded-[8px] bg-[#C6F806] px-2 py-[6px] leading-[16px] text-[#2E134D] hover:bg-[#B8E600] lg:hidden"
          onClick={handleViewDetails}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default JobCard;
