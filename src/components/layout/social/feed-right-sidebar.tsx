import React from 'react';

import { cn, getNewUserOnboardingStatus } from '@/lib';

import RecommendedCircles from './recommended-circles';
import WhatsHappening from './whats-happening';
import WhoToFollow from './who-to-follow';

const FeedRightSidebar = () => {
  const { isOnboarding } = getNewUserOnboardingStatus();
  return (
    <div
      className={cn(
        'scrollbar-hide fixed top-[78px] right-4 hidden h-[calc(100vh-94px)] flex-shrink-0 flex-col gap-4 overflow-y-auto lg:flex lg:w-[348px] 2xl:w-[388px]',
        isOnboarding && 'blur-sm filter'
      )}
    >
      <RecommendedCircles />
      <WhatsHappening />
      <WhoToFollow />
    </div>
  );
};

export default FeedRightSidebar;
