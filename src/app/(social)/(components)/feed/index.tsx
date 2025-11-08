import React from 'react';

import { getNewUserOnboardingStatus } from '@/lib';

import CreatePostCard from './components/create-post-card';
import InitialOnboardingFeed from './components/intial-onboarding/initial-onboarding-feed';
import PostCard from './components/post-card';
import PostFilter from './components/post-filter';

type Props = {};

const Feed = (props: Props) => {
  const { isOnboarding, isOnboardingFinished, isNewUser } =
    getNewUserOnboardingStatus();

  if (isOnboarding) {
    return <div></div>;
  }

  if (isOnboardingFinished && isNewUser) {
    return (
      <div className="mx-auto lg:max-w-[840px]">
        <InitialOnboardingFeed />;
      </div>
    );
  }

  return (
    <div className="mx-auto w-full lg:max-w-[840px] transition-all duration-300 flex flex-col gap-3">
      <CreatePostCard />
      <div className="flex flex-col gap-6">
        <div>
          <PostFilter isActive={false} onFilterClick={() => {}} />
          <PostCard index={0} />
        </div>
        <div className="flex flex-col gap-6">
          {Array.from({ length: 9 }).map((_, index) => (
            <PostCard key={index} index={index + 1} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feed;
