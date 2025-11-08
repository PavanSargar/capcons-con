'use client';

import React from 'react';

import FadeInOnScroll from '@/components/fade-in-on-scroll';

import Features from './features';
import FeedHero from './feed-hero';
import ReferEarn from './refer-earn';

const InitialOnboardingFeed = () => {
  return (
    <div className="font-secondary flex flex-col items-center gap-12  py-12">
      <FadeInOnScroll delay={100}>
        <FeedHero />
      </FadeInOnScroll>

      <FadeInOnScroll className="w-full!" delay={200}>
        <ReferEarn />
      </FadeInOnScroll>

      <FadeInOnScroll className="w-full" delay={300}>
        <Features />
      </FadeInOnScroll>
    </div>
  );
};

export default InitialOnboardingFeed;
