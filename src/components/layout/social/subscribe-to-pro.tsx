'use client';

import React from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { CustomButton } from '@/components/custom/custom-button';

import { cn, getImageUrl } from '@/lib/utils';

interface SubscribeToProProps {
  isCollapsed?: boolean;
}

const SubscribeToPro: React.FC<SubscribeToProProps> = ({
  isCollapsed = false,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (isCollapsed) {
    return (
      <div
        className={cn(
          'flex items-center justify-center self-stretch transition-all duration-300',
          'rounded-2xl border p-4',
          'bg-social-background-quinary',
          isDark ? 'border-[#3E3E3E]' : 'border-[#E2D9ED]'
        )}
        title="Subscribe to Pro"
      >
        <Image
          src={getImageUrl('social/sidebar/crown.svg')}
          alt="Subscribe to Pro"
          height={24}
          width={24}
          className={cn(
            'h-6 w-6',
            isDark ? 'text-social-primary invert' : 'text-[#8E2784]'
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col items-start gap-5 self-stretch transition-all duration-300',
        'rounded-2xl border p-6',
        'bg-social-background-quinary',
        isDark ? 'border-[#3E3E3E]' : 'border-[#E2D9ED]'
      )}
    >
      <h3
        className={cn(
          'font-montserrat w-full text-center text-2xl leading-8 font-semibold transition-all duration-300',
          isDark ? 'text-social-text-primary' : 'text-[#8E2784]'
        )}
      >
        Subscribe to Pro
      </h3>

      <p
        className={cn(
          'font-secondary text-center text-base leading-6 font-normal transition-all duration-300',
          isDark ? 'text-social-text-secondary' : 'text-social-primary'
        )}
      >
        Subscribe to unlock new features & if eligible, receive a share of
        revenue
      </p>

      <CustomButton
        variant="outlined"
        size="sm"
        className={cn(
          'font-secondary w-full rounded-[40px] text-[20px] font-medium transition-all duration-300',
          isDark
            ? 'border-secondary-lime text-secondary-lime hover:bg-secondary-lime/10'
            : 'border-[#8E2784] text-[#8E2784] hover:bg-[#8E2784]/10'
        )}
      >
        <Image
          src={getImageUrl('social/sidebar/crown.svg')}
          alt="Subscribe to Pro"
          height={24}
          width={24}
          className={cn(
            'h-6 w-6',
            isDark ? 'text-secondary-lime invert' : 'text-[#8E2784]'
          )}
        />
        Subscribe to Pro
      </CustomButton>
    </div>
  );
};

export default SubscribeToPro;
