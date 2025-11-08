'use client';

import { ChevronDown, Menu } from '@/assets/icons';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { CustomButton } from '@/components/custom';

import { useAuth } from '@/lib/auth-context';
import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { cn, getImageUrl } from '@/lib/utils';

import { Button } from '../../ui/button';
import ResourceMegaMenu from '../mega-menu/resource-mega-menu';
import MobileMenu from './mobile-menu';
import { navigationItems } from './navigation-config';

interface NavbarProps {
  variant?: 'transparent' | 'primary' | 'regular';
}
const Navbar = ({ variant = 'transparent' }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResourceMenuOpen, setIsResourceMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { userState } = useAuth();

  const handleResourceMouseEnter = () => {
    setIsResourceMenuOpen(true);
  };

  const handleResourceMouseLeave = () => {
    setIsResourceMenuOpen(false);
  };

  const handleLoginClick = () => {
    sendGTMEvent({ event: GTM_EVENTS.NAVIGATION.LOGIN_CLICK });
    router.push('/login');
  };

  const handleSignupClick = () => {
    sendGTMEvent({ event: GTM_EVENTS.NAVIGATION.SIGNUP_CLICK });
    router.push('/signup');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAuthPage = [
    '/login',
    '/signup',
    '/forgot-password',
    '/reset-password',
  ].includes(pathname);

  const isCirclePage = pathname.includes('/circle');

  // Pages that should always remain transparent with backdrop blur
  const alwaysTransparentPages = ['/about-us'];
  const shouldStayTransparent = alwaysTransparentPages.includes(pathname);

  if (isAuthPage || isCirclePage) {
    return null;
  }

  // Determine navbar background based on variant and scroll state
  const getNavbarBackground = () => {
    if (variant === 'primary') {
      return 'bg-[#39089D]';
    }

    if (variant === 'regular') {
      // Regular variant: solid when not scrolled, backdrop when scrolled
      return isScrolled
        ? 'bg-[rgba(33,44,100,0.48)] backdrop-blur-[20px]'
        : 'bg-[#39089D]';
    }

    if (variant === 'transparent') {
      // Always transparent pages stay with backdrop blur
      if (shouldStayTransparent) {
        return 'bg-[rgba(33,44,100,0.48)] backdrop-blur-[20px]';
      }

      // Regular transparent pages: solid when not scrolled, backdrop when scrolled
      return isScrolled
        ? 'bg-[rgba(33,44,100,0.48)] backdrop-blur-[20px]'
        : 'bg-[#39089D]';
    }

    return 'bg-[#39089D]'; // fallback
  };

  return (
    <>
      <nav
        className={cn(
          `sticky top-0 z-50 flex h-[52px] w-full items-center transition-all duration-300 ease-in-out lg:h-[90px] 2xl:h-[100px]`,
          getNavbarBackground()
        )}
      >
        <div className="mx-auto w-full max-w-[1920px] px-3 py-5 lg:px-[50px] lg:py-3 2xl:py-5">
          {/* Mobile Layout */}
          <div className="grid w-full grid-cols-3 items-center lg:hidden">
            <div className="flex items-center justify-start">
              <button
                onClick={toggleMobileMenu}
                className="flex h-8 w-8 items-center justify-center"
              >
                {isMobileMenuOpen ? (
                  <></>
                ) : (
                  <Menu className="text-foreground h-6 w-6" />
                )}
              </button>
            </div>

            <Link href="/" className="flex items-center">
              <Image
                src={getImageUrl('marketing/capcons-logo-2.png')}
                alt="CapCons Logo"
                width={98}
                height={32}
                className="h-full w-[98px]"
                quality={100}
                priority
              />
            </Link>

            <div className="font-secondary flex items-center justify-end">
              {userState !== 'logged_in' && (
                <Button
                  onClick={handleSignupClick}
                  size="mobile"
                  className="bg-secondary-lime hover:bg-secondary-lime/90 shadow-button rounded-[30px] font-bold text-[#2E134D]"
                >
                  Sign up
                </Button>
              )}
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden items-center justify-between lg:flex">
            <Link href="/" className="flex items-center">
              <Image
                src={getImageUrl('marketing/capcons-logo-2.png')}
                alt="CapCons Logo"
                width={217}
                height={73}
                className="h-full w-[98px] lg:h-[73px] lg:object-cover lg:w-[217px]"
                quality={100}
                priority
              />
            </Link>

            <div className="font-primary flex items-center space-x-12">
              {navigationItems.map((item) => {
                if (item.hasDropdown && item.label === 'Resources') {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={handleResourceMouseEnter}
                      onMouseLeave={handleResourceMouseLeave}
                    >
                      <button className="hover:text-secondary-lime h2-subheading-bold flex items-center gap-1 text-white transition-colors">
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isResourceMenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <ResourceMegaMenu
                        isOpen={isResourceMenuOpen}
                        onMouseEnter={handleResourceMouseEnter}
                        onMouseLeave={handleResourceMouseLeave}
                      />
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href || '/'}
                    className="hover:text-secondary-lime h2-subheading-bold text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center lg:gap-4 2xl:gap-6">
              {userState !== 'logged_in' && (
                <>
                  <CustomButton
                    onClick={handleLoginClick}
                    variant="ghost"
                    // size="xl"
                    className="h2-subheading-bold w-fit text-white transition-colors xl:h-[46px] xl:px-[14px] xl:py-[10px] 2xl:h-[54px] 2xl:px-[18px] 2xl:py-[12px]"
                  >
                    Log in
                  </CustomButton>
                  <CustomButton
                    onClick={handleSignupClick}
                    variant="primary"
                    className="bg-secondary-lime hover:bg-secondary-lime/90 shadow-button h2-subheading-bold inline-flex w-fit"
                  >
                    Sign up
                  </CustomButton>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
    </>
  );
};

export default Navbar;
