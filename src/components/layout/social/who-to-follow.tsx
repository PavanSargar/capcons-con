'use client';

import React from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { CustomButton } from '@/components/custom';

import { cn, getImageUrl } from '@/lib/utils';

interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
}

const WhoToFollow = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const users: User[] = [
    {
      id: '1',
      name: 'Jocelyn Vetrovs',
      username: '@elon musk',
      avatar: getImageUrl('marketing/blogs/dummy-avatar.png'),
    },
    {
      id: '2',
      name: 'Jaydon Workman',
      username: '@njrekgl',
      avatar: getImageUrl('marketing/blogs/dummy-avatar.png'),
    },
    {
      id: '3',
      name: 'Gretchen Curtis',
      username: '@KVREN',
      avatar: getImageUrl('marketing/blogs/dummy-avatar.png'),
    },
  ];

  return (
    <div
      className={cn(
        'flex w-full flex-col gap-5 rounded-2xl border p-6',
        'bg-social-background-quinary',
        isDark ? 'border-[#3E3E3E]' : 'border-[#E2D9ED]'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3
          className={cn(
            'text-xl font-semibold',
            isDark ? 'text-social-text-primary-light' : 'text-primary-blue-gem'
          )}
        >
          Who to Follow
        </h3>
        <button
          className={cn(
            'hover:opacity-80',
            isDark ? 'text-social-text-primary-light' : 'text-primary-blue-gem'
          )}
        >
          <span className="cursor-pointer text-sm font-medium underline">
            Show More
          </span>
        </button>
      </div>

      {/* Users List */}
      <div className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p
                  className={cn(
                    'font-medium',
                    isDark ? 'text-social-text-primary-light' : 'text-gray-900'
                  )}
                >
                  {user.name}
                </p>
                <p
                  className={cn(
                    'text-sm',
                    isDark ? 'text-social-dark-text-2' : 'text-gray-500'
                  )}
                >
                  {user.username}
                </p>
              </div>
            </div>
            <CustomButton
              variant="secondary"
              size="sm"
              className={cn(
                'rounded-full transition-all duration-300 border border-transparent px-4! py-2! text-sm font-medium',
                isDark
                  ? 'text-secondary-lime hover:bg-secondary-lime/80 hover:text-light-text-1 border-secondary-lime bg-transparent'
                  : 'bg-primary-blue-gem hover:bg-primary-blue-gem/80 border-primary-blue-gem text-white'
              )}
            >
              Follow
            </CustomButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhoToFollow;
