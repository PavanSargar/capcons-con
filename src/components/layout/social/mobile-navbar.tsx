'use client';

import { Inbox } from '@/assets/icons/social';

import React from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';

import { Bell, LogOut, Menu, MessageCircleMore, User, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/ui/mode-toggle';

import { getUser } from '@/lib/api/handlers/social/user/user.utils';
import { useAuth } from '@/lib/auth-context';

import { cn, getImageUrl, getNewUserOnboardingStatus } from '@/lib';

interface MobileNavbarProps {
  isOpen: boolean;
  onToggle: () => void;
}
const MobileNavbar = ({ isOpen, onToggle }: MobileNavbarProps) => {
  const { theme } = useTheme();
  const { logout } = useAuth();
  const isDark = theme === 'dark';
  const user = getUser();

  const { isOnboarding } = getNewUserOnboardingStatus();

  const mobileLogoUrl = isDark
    ? 'social/capcons-icon-white.svg'
    : 'social/capcons-icon-dark.svg';

  const userData = {
    fullName: user?.name,
    username: user?.user_name,
    avatar: user?.pfp_url || getImageUrl('/marketing/blogs/dummy-avatar.png'),
  };

  const handleLogout = async () => {
    await logout();
  };

  const handleMobileMenuToggle = () => {
    onToggle();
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
            <Button
              variant="ghost"
              className="h-10 w-10 p-0 transition-all duration-200 hover:scale-110 hover:bg-transparent"
              onClick={() => handleMobileMenuToggle()}
            >
              <div className="relative h-5 w-5">
                <Menu
                  color={isDark ? '#fff' : '#000'}
                  width={20}
                  height={20}
                  className={cn(
                    'absolute inset-0 transition-all duration-300 ease-in-out',
                    isOpen
                      ? 'scale-75 rotate-180 opacity-0'
                      : 'scale-100 rotate-0 opacity-100'
                  )}
                />
                <X
                  color={isDark ? '#fff' : '#000'}
                  width={20}
                  height={20}
                  className={cn(
                    'absolute inset-0 transition-all duration-300 ease-in-out',
                    isOpen
                      ? 'scale-100 rotate-0 opacity-100'
                      : 'scale-75 rotate-180 opacity-0'
                  )}
                />
              </div>
            </Button>
          </div>

          <div className="absolute left-1/2 flex -translate-x-1/2 transform items-center">
            <Link href="/" className="text-xl font-bold">
              <Image
                src={getImageUrl(mobileLogoUrl)}
                alt="CapCons"
                width={32}
                height={32}
                className="h-8 w-auto"
                priority
              />
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              className="h-10 w-10 p-0 transition-all duration-200 hover:scale-110 hover:bg-transparent"
            >
              <Bell color={isDark ? '#fff' : '#000'} width={20} height={20} />
            </Button>

            <Button
              variant="ghost"
              className="h-10 w-10 p-0 transition-all duration-200 hover:scale-110 hover:bg-transparent"
            >
              <MessageCircleMore
                color={isDark ? '#EBEBEB' : '#483060'}
                width={20}
                height={20}
              />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MobileNavbar;
