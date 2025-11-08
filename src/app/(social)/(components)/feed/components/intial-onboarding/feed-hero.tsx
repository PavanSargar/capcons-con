'use client';

import React from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { cn, getImageUrl } from '@/lib/utils';

type Props = {};

const FeedHero = (props: Props) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const logoUrl = '/social/capcons-icon.svg';

  return (
    <div className="mb-16 flex items-center justify-between text-left">
      <div className="flex flex-col gap-3 lg:gap-4 xl:gap-5">
        <h1
          className={cn(
            'mb-6 text-4xl font-bold',
            isDark
              ? 'text-social-text-primary-light'
              : 'text-social-light-text-1'
          )}
        >
          Welcome to
          <br />
          your Feed, Haylie
        </h1>

        <div
          className={cn(
            'max-w-md space-y-4 text-sm',
            isDark ? 'text-social-dark-text-2' : 'text-social-light-text-1'
          )}
        >
          <p>We recommend you a few tasks for a headstart on Capcons.</p>
          <p>
            With every task complete, you earn{' '}
            <span
              className={cn(
                'font-bold',
                isDark
                  ? 'text-social-text-primary-light'
                  : 'text-social-light-text-1'
              )}
            >
              Experience Points - XP
            </span>
            . Earning XP allows you to avail special offers for your profile.
          </p>
        </div>
      </div>
      <div className="relative mb-8">
        <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
          <Image
            src={getImageUrl(logoUrl)}
            alt="Capcons Logo"
            width={300}
            height={300}
            className={cn(
              'object-contain',
              isDark ? 'mix-blend-multiply filter' : ''
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default FeedHero;
