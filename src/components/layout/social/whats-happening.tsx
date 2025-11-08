'use client';

import React from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { MoreHorizontal } from 'lucide-react';
import { cn, getImageUrl } from '@/lib/utils';

interface TrendingItem {
  id: string;
  category?: string;
  title: string;
  subtitle?: string;
  location?: string;
}

const WhatsHappening = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const trendingItems: TrendingItem[] = [
    {
      id: '1',
      category: 'Business & finance',
      title: '#stockmarketcrash',
      subtitle: 'Trending',
    },
    {
      id: '2',
      title: '#goldrate',
      location: 'Trending in India',
    },
    {
      id: '3',
      title: '#goldrate',
      location: 'Trending in India',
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
        <h3 className={cn('text-xl font-semibold', isDark ? 'text-social-text-primary-light' : 'text-primary-blue-gem')}>
          What's Happening
        </h3>
        <button className={cn('hover:opacity-80', isDark ? 'text-social-text-primary-light' : 'text-primary-blue-gem')}>
          <span className="cursor-pointer text-sm font-medium underline">Show More</span>
        </button>
      </div>

      {/* Live Stream Section */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 overflow-hidden rounded-full">
          <Image
            src={getImageUrl('marketing/blogs/dummy-avatar.png')}
            alt="Khloe"
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex-1">
          <p className={cn('font-medium', isDark ? 'text-social-text-primary-light' : 'text-gray-900')}>Khloe in wonderland</p>
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-red-500"></div>
            <span className={cn('text-sm', isDark ? 'text-social-dark-text-2' : 'text-gray-500')}>LIVE</span>
          </div>
        </div>
      </div>

      {/* Trending Items */}
      <div className="space-y-4">
        {trendingItems.map((item) => (
          <div key={item.id} className="flex items-start justify-between">
            <div className="flex-1">
              {item.category && (
                <p className={cn('text-sm', isDark ? 'text-social-dark-text-2' : 'text-gray-500')}>{item.category} • {item.subtitle}</p>
              )}
              {item.location && (
                <p className={cn('text-sm', isDark ? 'text-social-dark-text-2' : 'text-gray-500')}>{item.location}</p>
              )}
              <p className={cn('font-medium', isDark ? 'text-social-text-primary-light' : 'text-gray-900')}>{item.title}</p>
            </div>
            <button className={cn('hover:opacity-80', isDark ? 'text-social-dark-text-2' : 'text-gray-400')}>
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatsHappening;