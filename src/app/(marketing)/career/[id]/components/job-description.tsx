import React from 'react';

import { Job } from '@/lib/api/types';

interface Props {
  job: Job;
}

const JobDescription = ({ job }: Props) => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h2 className="h1-heading-bold leading-[40px] text-[#2E134D]">
          About this role
        </h2>
        <div
          className="text-editor h3-body1-medium leading-[24px] text-[#2E134D]"
          dangerouslySetInnerHTML={{
            __html: job?.description || '<p>Job description not available.</p>',
          }}
        />
      </div>
    </div>
  );
};

export default JobDescription;
