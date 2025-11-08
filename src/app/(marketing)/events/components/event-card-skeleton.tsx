import React from 'react';

const EventCardSkeleton = () => (
  <div className="min-w-[280px] max-w-[380px] flex-1 animate-pulse">
    <div className="rounded-lg bg-gray-200 h-[200px] w-full mb-4"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
    </div>
  </div>
);

export default EventCardSkeleton; 