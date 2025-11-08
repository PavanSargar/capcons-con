'use client';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { careerApi } from '@/lib/api/handlers/marketing/career';
import { Job } from '@/lib/api/types';

interface Props {
  currentJobId?: string;
}

const OtherJobsSidebar = ({ currentJobId }: Props) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await careerApi.getJobs();
      setJobs(response?.data || []);
    } catch (err) {
      setError('Failed to load jobs');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = currentJobId
    ? jobs.filter((job) => job.id !== currentJobId)
    : jobs;

  if (loading) {
    return (
      <div className="flex flex-col gap-6 lg:gap-4 xl:gap-5">
        <h3 className="font-secondary h2-subheading-bold leading-[30px] text-[#2E134D]">
          Other jobs
        </h3>
        <div className="flex items-center justify-center py-8">
          <p className="font-secondary text-[#2E134D]">Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-6 lg:gap-4 xl:gap-5">
        <h3 className="font-secondary h2-subheading-bold leading-[30px] text-[#2E134D]">
          Other jobs
        </h3>
        <div className="flex items-center justify-center py-8">
          <p className="font-secondary text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (filteredJobs.length === 0) {
    return (
      <div className="flex flex-col gap-6 lg:gap-4 xl:gap-5">
        <h3 className="font-secondary h2-subheading-bold leading-[30px] text-[#2E134D]">
          Other jobs
        </h3>
        <div className="flex items-center justify-center py-8">
          <p className="font-secondary text-[#2E134D]">
            No other jobs available at the moment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-4 xl:gap-5">
      <h3 className="font-secondary h2-subheading-bold leading-[30px] text-[#2E134D]">
        Other jobs
      </h3>

      <div className="flex flex-col gap-4 lg:gap-3 xl:gap-3">
        {filteredJobs?.slice(0, 5)?.map((job, index) => (
          <div
            key={job.id}
            className={`flex h-[124px] items-center justify-between rounded-[16px] p-6 lg:p-4 xl:p-5 ${
              index === 0 ? 'bg-[#160925]' : 'bg-[#ECECEC]'
            }`}
          >
            <div className="flex flex-col gap-3 lg:gap-2 xl:gap-2">
              <h4
                className={`font-secondary h3-body1-medium leading-[24px] ${index === 0 ? 'text-white' : 'text-[#2E134D]'}`}
              >
                {job.title}
              </h4>
              <p
                className={`font-secondary h6-body4-light leading-[16px] ${index === 0 ? 'text-white' : 'text-[#2E134D]'}`}
              >
                {job.workMode || job.location}
              </p>
            </div>

            <Link href={`/career/${job.id}`}>
              <Button className="font-secondary flex items-center justify-center gap-2 rounded-[24px] bg-[#C6F806] px-4 py-2 leading-6 font-medium text-[#2E134D] shadow-sm hover:bg-[#C6F806]/90 lg:gap-1 lg:px-3 lg:py-1.5 lg:text-[12px] xl:gap-1 xl:px-3 xl:py-1.5 xl:text-[14px] 2xl:text-[16px]">
                View Details
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OtherJobsSidebar;
