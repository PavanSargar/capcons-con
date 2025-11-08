'use client';

import React from 'react';
import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';
import { BellIcon, LogOut, Search, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { Inbox } from '@/assets/icons/social';

import { getUser } from '@/lib/api/handlers/social/user/user.utils';
import { useAuth } from '@/lib/auth-context';
import { cn, getImageUrl, getNewUserOnboardingStatus } from '@/lib';

const DesktopNavbar = () => {
  const { theme } = useTheme();
  const { logout } = useAuth();
  const isDark = theme === 'dark';
  const user = getUser();

  const { isOnboarding } = getNewUserOnboardingStatus();

  const logoUrl = isDark
    ? '/marketing/capcons-logo.svg'
    : '/marketing/capcons-logo-dark-2.svg';

  const userData = {
    fullName: user?.name,
    username: user?.user_name,
    avatar: user?.pfp_url || getImageUrl('/marketing/blogs/dummy-avatar.png'),
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav
      className={cn(
        'bg-social-background-quinary font-secondary! sticky top-0 z-50 h-[62px] w-full backdrop-blur-sm',
        isDark ? 'border-b border-[#3E3E3E]' : 'border-b border-[#E2D9ED]',
        isOnboarding && 'blur-sm filter'
      )}
    >
      <div className="mx-auto max-w-[1900px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[62px] items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold">
              <Image
                src={getImageUrl(logoUrl)}
                alt="CapCons"
                width={isDark ? 100 : 150}
                height={isDark ? 100 : 150}
                className={cn(
                'h-8 w-auto sm:h-10',
                !isDark &&'h-10 sm:h-12'
                )}
                priority
              />
            </Link>
          </div>

          <div className="flex-1 items-center justify-center px-8 flex">
            <div className="relative w-full max-w-[472px] rounded-[20px]">
              <Search
                className="text-social-text-muted absolute top-1/2 left-3 -translate-y-1/2 transform"
                size={18}
              />
              <Input
                type="text"
                placeholder="Search CapCons..."
                className="bg-social-background-secondary border-social-input-border-color text-social-text-secondary placeholder:text-social-text-muted focus:border-social-primary w-full rounded-[20px] py-2 pr-3 pl-11 text-base leading-6"
              />
            </div>
          </div>

          <div className="items-center flex">
            <div className="flex items-center">
              <div className="relative">
                <Button
                  variant="ghost"
                  className="h-12 w-12 p-0 hover:bg-transparent transition-all duration-200 hover:scale-110"
                >
                  <Inbox
                    color={isDark ? '#EBEBEB' : '#483060'}
                    width={24}
                    height={24}
                  />
                </Button>
              </div>

              <div className="relative">
                <Button
                  variant="ghost"
                  className="h-12 w-12 p-0 hover:bg-transparent transition-all duration-200 hover:scale-110"
                >
                  <BellIcon
                    color={isDark ? '#fff' : '#000'}
                    width={24}
                    height={24}
                  />
                </Button>
              </div>

              <div className="relative">
                <Button
                  variant="ghost"
                  className="h-12 w-12 p-0 hover:bg-transparent transition-all duration-200 hover:scale-110"
                >
                  <User
                    color={isDark ? '#fff' : '#000'}
                    width={24}
                    height={24}
                  />
                </Button>
              </div>
            </div>

            <div className="w-12"></div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="font-secondary flex cursor-pointer items-center space-x-3 transition-all duration-200 rounded-lg p-2 ">
                  <Image
                    src={userData.avatar}
                    alt={userData.fullName || ''}
                    className="h-9 w-9 rounded-full transition-all duration-200"
                    width={36}
                    height={36}
                  />
                  <div className="hidden flex-col lg:flex">
                    <span
                      className={cn(
                        'leading-5 font-medium font-secondary lg:text-sm 2xl:text-base transition-colors duration-200',
                        isDark ? 'text-secondary-lime' : 'text-social-primary'
                      )}
                    >
                      {userData.fullName}
                    </span>
                    <span className="text-social-text-secondary font-secondary leading-5 font-normal lg:text-xs 2xl:text-sm transition-colors duration-200">
                      {userData.username}
                    </span>
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className={cn(
                  'bg-social-background w-56',
                  isDark ? 'border-[#3E3E3E]' : 'border-[#E2D9ED]'
                )}
                align="end"
                forceMount
              >
                <DropdownMenuItem className="focus:bg-social-background-secondary font-secondary text-social-light-text-1 focus:text-social-light-text-1 cursor-pointer">
                  <ModeToggle variant="text" />
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="focus:bg-social-background-secondary font-secondary text-social-light-text-1 focus:text-social-light-text-1 flex cursor-pointer items-center gap-2"
                  onClick={handleLogout}
                >
                  <LogOut
                    className={cn(
                      isDark
                        ? 'text-social-light-text-2'
                        : 'text-social-light-text-1',
                      'text-base'
                    )}
                    width={24}
                    height={24}
                  />
                  <span
                    className={cn(
                      isDark
                        ? 'text-social-light-text-2'
                        : 'text-social-light-text-1',
                      'text-base'
                    )}
                  >
                    Log out
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DesktopNavbar;
