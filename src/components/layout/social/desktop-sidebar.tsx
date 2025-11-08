'use client';

import React, { useState } from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn, getImageUrl, getNewUserOnboardingStatus } from '@/lib';

import SubscribeToPro from './subscribe-to-pro';

interface DesktopMenuItemProps {
  icon: string;
  label: string;
  isActive?: boolean;
  isCollapsed?: boolean;
  onClick?: () => void;
}

const DesktopMenuItem = (props: DesktopMenuItemProps) => {
  const { icon, label, isActive, isCollapsed, onClick } = props;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { isOnboarding } = getNewUserOnboardingStatus();

  return (
    <div
      className={cn(
        'hover:bg-social-muted hover:text-social-secondary-foreground flex w-full cursor-pointer items-center transition-all duration-300 hover:opacity-80',
        'rounded-lg py-2',
        isCollapsed ? 'justify-start px-3' : 'gap-4 pr-6 pl-3',
        isDark && isActive ? 'hover:bg-[#403F41]' : '',
        isActive
          ? isDark
            ? 'text-social-secondary-foreground bg-[#403F41]'
            : 'bg-social-muted text-social-muted-foreground'
          : '',
        isOnboarding && 'blur-sm filter'
      )}
      onClick={onClick}
      title={isCollapsed ? label : undefined}
    >
      <Image
        src={icon}
        alt={label}
        height={24}
        width={24}
        className={cn(
          'flex-shrink-0 transition-all duration-300 h-6 w-6',
          isDark
            ? 'text-social-text-primary invert-100'
            : 'text-social-light-text-1'
        )}
      />
      <span
        className={cn(
          'font-secondary text-base leading-6 font-normal text-nowrap transition-all duration-300',
          isCollapsed
            ? 'hidden w-0 overflow-hidden opacity-0 lg:block'
            : 'hidden w-auto opacity-100 lg:block',
          isDark ? 'text-social-text-primary' : 'text-social-light-text-1'
        )}
      >
        {label}
      </span>
    </div>
  );
};

interface DesktopSidebarProps {
  menuItems: Array<{
    icon: string;
    label: string;
    href: string;
  }>;
}

const DesktopSidebar = ({ menuItems }: DesktopSidebarProps) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isCollapsed, setIsCollapsed] = useState(true);
  const pathname = usePathname();

  const handleMouseEnter = () => {
    setIsCollapsed(false);
  };

  const handleMouseLeave = () => {
    setIsCollapsed(true);
  };

  return (
    <div
      className={cn(
        'scrollbar-hide fixed flex h-[calc(100vh-94px)] flex-shrink-0 flex-col gap-4 overflow-y-auto transition-all duration-300 ease-in-out',
        'top-[78px] left-4',
        isCollapsed ? 'w-[64px]' : 'w-[50px] lg:w-[238px] 2xl:w-[278px]'
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={cn(
          'flex flex-shrink-0 flex-col items-start gap-3',
          'w-full rounded-2xl border py-6 transition-all duration-300',
          'scrollbar-hide max-h-[500px] overflow-y-auto',
          'bg-social-background-quinary',
          isCollapsed ? 'px-2' : 'px-3',
          isDark ? 'border-[#3E3E3E]' : 'border-[#E2D9ED]'
        )}
      >
        {menuItems.map((item, index) => (
          <Link
            className="w-full"
            href={item.href}
            key={`${item.label}-${index}`}
          >
            <DesktopMenuItem
              icon={item.icon}
              label={item.label}
              isActive={pathname === item.href}
              isCollapsed={isCollapsed}
            />
          </Link>
        ))}
      </div>

      <SubscribeToPro isCollapsed={isCollapsed} />
    </div>
  );
};

export default DesktopSidebar;
