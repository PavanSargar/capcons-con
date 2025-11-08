import React from 'react';

import { Loader2Icon } from 'lucide-react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center">
    <Loader2Icon className="text-social-primary-2-blue h-8 w-8 animate-spin" />
    <span className="sr-only">Loading...</span>
  </div>
);

export default LoadingSpinner;
