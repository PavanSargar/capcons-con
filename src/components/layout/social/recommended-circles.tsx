'use client';

import React from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { cn, getImageUrl } from '@/lib/utils';

interface Circle {
  id: string;
  name: string;
  avatar: string;
}

const RecommendedCircles = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const circles: Circle[] = [
    {
      id: '1',
      name: 'Isaac',
      avatar: getImageUrl('marketing/blogs/dummy-avatar.png'),
    },
    {
      id: '2',
      name: 'Aspen',
      avatar: getImageUrl('marketing/blogs/dummy-avatar.png'),
    },
  ];

  return (
    <div
      className={cn(
        'h-[196px] w-full rounded-2xl border p-6',
        'bg-social-background-quinary',
        isDark ? 'border-[#3E3E3E]' : 'border-[#E2D9ED]'
      )}
    >
      <h3
        className={cn(
          'mb-6 text-xl font-semibold',
          isDark ? 'text-social-text-primary-light' : 'text-primary-blue-gem'
        )}
      >
        Recommended Circles
      </h3>

      <div className="flex items-center justify-between">
        <div className="flex flex-col items-center">
          <div
            className={cn(
              'flex h-[72px] w-[72px] cursor-pointer transition-all duration-300 items-center justify-center rounded-full',
              isDark
                ? 'bg-secondary-lime hover:bg-secondary-lime/80 text-light-text-1'
                : 'bg-primary-blue-gem hover:bg-primary-blue-gem/80 text-white'
            )}
          >
            <span role="button" className="cursor-pointer text-3xl font-light">
              +
            </span>
          </div>
          <span
            role="button"
            className={cn(
              'mt-2 text-sm font-medium',
              isDark ? 'text-secondary-lime' : 'text-primary-blue-gem'
            )}
          >
            Create Circle
          </span>
        </div>

        {circles.map((circle) => (
          <div key={circle.id} className="flex flex-col items-center">
            <div className="h-[72px] w-[72px] overflow-hidden rounded-full">
              <Image
                src={circle.avatar}
                alt={circle.name}
                width={72}
                height={72}
                className="h-full w-full object-cover"
              />
            </div>
            <span
              className={cn(
                'mt-2 text-sm font-medium',
                isDark ? 'text-social-dark-text-2' : 'text-gray-700'
              )}
            >
              {circle.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedCircles;
