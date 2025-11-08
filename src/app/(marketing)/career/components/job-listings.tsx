'use client';

import React, { useEffect, useState } from 'react';

import { careerApi } from '@/lib/api/handlers/marketing/career';
import { Job } from '@/lib/api/types';

import JobCard from './job-card';

type Props = {
  selectedArea: string;
  onJobViewDetails?: (job: Job) => void;
};

const JobListings = ({ selectedArea, onJobViewDetails }: Props) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await careerApi.getJobs();

      setJobs(response?.data);
    } catch (err) {
      setError('An error occurred while fetching jobs');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(
    (job) => selectedArea === 'all' || job.category === selectedArea
  );

  if (loading) {
    return (
      <div className="mt-12 flex flex-col gap-6">
        <h3 className="font-primary text-center text-[28px] leading-[36px] font-bold text-[#400E4D]">
          Available Positions
        </h3>
        <div className="py-12 text-center">
          <p className="font-secondary text-[18px] text-gray-600">
            Loading positions...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-12 flex flex-col gap-6">
        <h3 className="font-primary text-center text-[28px] leading-[36px] font-bold text-[#400E4D]">
          Available Positions
        </h3>
        <div className="py-12 text-center">
          <p className="font-secondary text-[18px] text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 flex flex-col gap-6">
      {/* <h3 className="font-primary text-center text-[28px] leading-[36px] font-bold text-[#400E4D]">
        Available Positions
      </h3> */}

      {filteredJobs.length > 0 ? (
        <div className="flex flex-col gap-4">
          {filteredJobs.map((job) => (
            <JobCard key={job?.id} job={job} onViewDetails={onJobViewDetails} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="font-secondary text-[18px] text-gray-600">
            No positions available in this area at the moment.
          </p>
        </div>
      )}
    </div>
  );
};

export default JobListings;
