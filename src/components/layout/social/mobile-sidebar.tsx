'use client';

import React, { useState } from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ModeToggle } from '@/components/ui/mode-toggle';
import { Separator } from '@/components/ui/separator';
import { Sheet } from '@/components/ui/sheet';
import { SheetContent } from '@/components/ui/sheet';

import { getUser } from '@/lib/api/handlers/social/user/user.utils';
import { useAuth } from '@/lib/auth-context';

import { cn, getImageUrl, getNewUserOnboardingStatus } from '@/lib';

interface MobileMenuItemProps {
  icon: string;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

const MobileMenuItem = (props: MobileMenuItemProps) => {
  const { icon, label, isActive, onClick } = props;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { isOnboarding } = getNewUserOnboardingStatus();

  return (
    <div
      className={cn(
        'hover:bg-social-muted hover:text-social-secondary-foreground mx-2 flex max-w-[286px] cursor-pointer items-start rounded-[20px] transition-all duration-300 hover:opacity-80',
        'justify-start gap-2 px-3 py-2',
        isDark && isActive ? 'hover:bg-[#403F41]' : '',
        isActive
          ? isDark
            ? 'text-social-secondary-foreground bg-[#403F41]'
            : 'bg-social-muted text-social-muted-foreground'
          : '',
        isOnboarding && 'blur-sm filter'
      )}
      onClick={onClick}
      title={label}
    >
      <Image
        src={icon}
        alt={label}
        height={20}
        width={20}
        className={cn(
          'h-5 w-5 flex-shrink-0 transition-all duration-300',
          isDark
            ? 'text-social-text-primary invert-100'
            : 'text-social-light-text-1'
        )}
      />
      <span className="font-secondary text-sm font-medium">{label}</span>
    </div>
  );
};

interface MobileSidebarProps {
  menuItems: Array<{
    icon: string;
    label: string;
    href: string;
  }>;
  isOpen: boolean;
  onToggle: () => void;
}

const MobileSidebar = ({ menuItems, isOpen, onToggle }: MobileSidebarProps) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { theme } = useTheme();
  const { logout } = useAuth();
  const isDark = theme === 'dark';
  const pathname = usePathname();

  const user = getUser();

  const userData = {
    fullName: user?.name,
    username: user?.user_name,
    avatar: user?.pfp_url || getImageUrl('/marketing/blogs/dummy-avatar.png'),
  };

  const toggleSidebar = () => {
    onToggle?.();
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    logout();
    setIsLoggingOut(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={toggleSidebar}>
      <SheetContent
        className={cn('rounded-r-[16px] max-w-[310px]', isLoggingOut && 'blur-[2px] filter')}
        side="left"
        hideCloseButton
      >
        <div
          className={cn(
            'scrollbar-hide flex h-full flex-shrink-0 flex-col gap-4'
          )}
        >
          <div
            className={cn(
              'flex flex-shrink-0 flex-col items-start gap-2 rounded-r-[16px]',
              'h-full w-full border py-6 transition-all duration-300',
              'scrollbar-hide overflow-y-auto',
              'bg-social-background-quinary'
            )}
          >
            <div className="flex w-full items-center justify-between px-6">
              <div
                className={cn(
                  'font-secondary flex cursor-pointer items-center gap-3 rounded-lg transition-all duration-200'
                )}
              >
                <Image
                  src={userData.avatar}
                  alt={userData.fullName || ''}
                  className="h-12 w-12 rounded-full transition-all duration-200"
                  width={48}
                  height={48}
                />
                <div className="flex-col lg:flex">
                  <span
                    className={cn(
                      'font-secondary block font-semibold transition-colors duration-200 lg:text-sm 2xl:text-base',
                      isDark
                        ? 'text-secondary-lime'
                        : 'text-social-primary-2-blue'
                    )}
                  >
                    {userData.fullName}
                  </span>
                  <span className="text-social-text-secondary font-secondary block text-xs font-normal transition-colors duration-200">
                    {userData.username || '@username'}
                  </span>
                </div>
              </div>
              <ModeToggle variant="icon-bg" />
            </div>

            {menuItems.map((item, index) => (
              <Link
                className={cn('w-full', index === 0 && 'mt-2')}
                href={item.href}
                key={`${item.label}-${index}`}
              >
                <MobileMenuItem
                  icon={item.icon}
                  label={item.label}
                  isActive={pathname === item.href}
                  // isCollapsed={isCollapsed}
                />
              </Link>
            ))}
            <Separator />
            <Link href="/settings" role="button">
              <MobileMenuItem
                icon={getImageUrl('social/settings.svg')}
                label="Settings"
                isActive={false}
              />
            </Link>
            <Link href="/purchase" role="button">
              <MobileMenuItem
                icon={getImageUrl('social/payments.svg')}
                label="Purchase"
                isActive={false}
              />
            </Link>
            <Link href="/help-center" role="button">
              <MobileMenuItem
                icon={getImageUrl('social/error.svg')}
                label="Help Center"
                isActive={false}
              />
            </Link>

            <span onClick={handleLogout} role="button">
              <MobileMenuItem
                icon={getImageUrl('social/logout-dark.svg')}
                label="Log out"
                isActive={false}
              />
            </span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
