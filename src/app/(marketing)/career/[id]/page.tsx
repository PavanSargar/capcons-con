import React from 'react';
import dynamic from 'next/dynamic';

import { notFound } from 'next/navigation';

const CtaBannerHero = dynamic(() => import('@/components/cta-banner-hero'));

import { careerApi } from '@/lib/api';
import { Job } from '@/lib/api/types';

const CareerDetailHeader = dynamic(() => import('./components/career-detail-header'));
const JobDescription = dynamic(() => import('./components/job-description'));
const OtherJobsSidebar = dynamic(() => import('./components/other-jobs-sidebar'));

// export const dynamic = '';

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const CareerDetail = async ({ params }: Props) => {
  const { id } = await params;
  let job: Job;

  try {
    const response = await careerApi.getJobById(id);
    job = response?.details?.data;

    if (!job) {
      notFound();
    }
  } catch (error) {
    console.error('Error fetching job:', error);
    notFound();
  }

  return (
    <div>
      <CareerDetailHeader job={job} />
      <div className="px-4 py-8 md:px-[100px] md:py-[50px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          <div className="flex-1">
            <JobDescription job={job} />
          </div>

          <div className="w-full lg:w-[330px] xl:w-[360px] 2xl:w-[390px]">
            <OtherJobsSidebar currentJobId={job?.id} />
          </div>
        </div>
        <div className="lg:mt-[40px] xl:mt-[50px] 2xl:mt-[85px]">
          <CtaBannerHero />
        </div>
      </div>
    </div>
  );
};

export default CareerDetail;
