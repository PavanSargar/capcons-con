'use client';

import * as React from 'react';

import { useTheme } from 'next-themes';

import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { cn } from '@/lib';

import { Switch } from './switch';

interface ModeToggleProps {
  className?: string;
  variant?: 'icon' | 'text' | 'icon-bg';
}

export function ModeToggle({ className, variant = 'icon' }: ModeToggleProps) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  if (variant === 'text') {
    return (
      <button className="flex items-center gap-2" onClick={toggleTheme}>
        <Moon
          className={cn(
            isDark ? 'text-social-light-text-2' : 'text-social-light-text-1'
          )}
          width={24}
          height={24}
        />
        <span
          className={cn(
            isDark ? 'text-social-light-text-2' : 'text-social-light-text-1',
            'text-base'
          )}
        >
          Dark Mode
        </span>
        <Switch
          className="cursor-pointer"
          checked={theme === 'dark'}
          onChange={toggleTheme}
        />
      </button>
    );
  }

  if (variant === 'icon-bg') {
    return (
      <span
        className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#EFEFEF87]"
        role="button"
        onClick={toggleTheme}
      >
        {theme === 'light' ? (
          <Moon className="h-5 w-5" />
        ) : (
          <Sun className="h-5 w-5 text-[#1C1B1F]" />
        )}
      </span>
    );
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      {theme === 'light' ? (
        <Moon className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <Sun className="h-[1.2rem] w-[1.2rem]" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
