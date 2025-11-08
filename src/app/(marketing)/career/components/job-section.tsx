'use client';

import React, { useState } from 'react';

import ContributionAreas from './contribution-areas';
import JobListings from './job-listings';
import type { Job } from '@/lib/api/types';

type Props = {};

const JobSection = (props: Props) => {
  const [selectedArea, setSelectedArea] = useState('all');

  const handleJobViewDetails = (job: Job) => {
  };

  return (
    <div className="flex flex-col gap-0 lg:gap-[36px] px-[16px] lg:px-[150px]">
      <ContributionAreas
        selectedArea={selectedArea}
        onAreaChange={setSelectedArea}
      />

      <JobListings
        selectedArea={selectedArea}
        onJobViewDetails={handleJobViewDetails}
      />
    </div>
  );
};

export default JobSection; 