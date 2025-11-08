'use client';

import {
  AppStore,
  Facebook,
  Facebook2,
  Instagram,
  LinkedIn,
  PlayStore,
  Reddit,
  X,
  YouTube,
} from '@/assets/icons';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { FacebookIcon } from 'lucide-react';

import { CustomButton } from '@/components/custom';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';

import CapCons from '@/assets/logos/capcons-logo.png';

export const FOOTER_NAVIGATION = [
  {
    label: 'Terms and Conditions',
    href: '/terms',
  },
  {
    label: 'Privacy',
    href: '/privacy',
  },
  {
    label: 'Contact Us',
    href: '/contact-us',
  },
  {
    label: 'About Us',
    href: '/about-us',
  },
  {
    label: 'Careers',
    href: '/career',
  },
  {
    label: "FAQ's",
    href: '/faqs',
  },
  {
    label: 'Media',
    href: '/media',
  },
];

export const SOCIAL_MEDIA_LINKS = [
  {
    name: 'Facebook',
    href: 'https://m.facebook.com/capcons/',
    icon: Facebook,
    // isLucide: true,
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/capcons',
    icon: X,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/capcons',
    icon: Instagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/capcons/',
    icon: LinkedIn,
  },
  {
    name: 'Reddit',
    href: 'https://reddit.com',
    icon: Reddit,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: YouTube,
  },
];

const Footer = () => {
  const pathname = usePathname();
  const isAuthPage = [
    '/login',
    '/signup',
    '/forgot-password',
    '/reset-password',
  ].includes(pathname);
  const router = useRouter();
  const handleAppStoreClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.APP.APP_STORE_CLICK,
      app_store: 'apple',
      location: 'footer',
    });
  };

  const handlePlayStoreClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.APP.PLAY_STORE_CLICK,
      app_store: 'google',
      location: 'footer',
    });
  };

  const handleSocialClick = (platform: string, url: string) => {
    sendGTMEvent({
      event: GTM_EVENTS.SOCIAL.FOLLOW_SOCIAL,
      social_platform: platform.toLowerCase(),
      social_url: url,
      location: 'footer',
    });
  };

  const handleFooterLinkClick = (label: string, href: string) => {
    sendGTMEvent({
      event: GTM_EVENTS.NAVIGATION.FOOTER_LINK_CLICK,
      link_text: label,
      link_url: href,
      location: 'footer',
    });
  };

  const handleStartBuildingNowClick = () => {
    router.push('/signup');
    sendGTMEvent({
      event: GTM_EVENTS.NAVIGATION.START_BUILDING_NOW_CLICK,
      location: 'footer',
    });
  };

  if (isAuthPage || pathname.includes('/circle')) {
    return null;
  }
  return (
    <div className="bg-primary-blue-gem">
      {/* <div className="h-[20px] rounded-b-[24px] bg-white lg:h-[124px] lg:rounded-b-[100px]" /> */}

      <footer className="relative flex w-full flex-col gap-8 pt-[40px] md:gap-[50px] lg:pt-[100px]">
        <div className="relative z-10 mx-auto mt-[40px] w-full px-[16px] lg:mt-[70px] lg:px-[50px]">
          {/* Main Content */}
          <div className="flex flex-col gap-3 md:gap-8">
            <div className="flex flex-col items-center justify-center text-center lg:gap-3">
              <h1 className="h0-marketing-heading-bold hidden text-white lg:block">
                Start Your Journey with CapCons!
              </h1>
              <h1 className="block text-center text-[20px] leading-[28px] font-bold text-nowrap text-white lg:hidden lg:text-nowrap">
                Start Your Journey with CapCons!
              </h1>
              <h2 className="h2-subheading-bold hidden text-white lg:block">
                Join now and build your communications!
              </h2>
              <h2 className="h6-body4-regular block text-center leading-[18px] text-nowrap text-white lg:hidden lg:text-nowrap">
                Join now and build your communications!
              </h2>
            </div>
            <div className="flex w-full items-center justify-center">
              <CustomButton
                onClick={handleStartBuildingNowClick}
                variant="primary"
                className="font-secondary 3xl:h-[72px] 3xl:px-[34px] 3xl:py-[24px] h-[32px] w-fit rounded-[40px] px-[18px] py-[12px] text-[12px] font-semibold lg:h-[54px] lg:px-[20px] lg:py-[12px] lg:text-[20px]"
              >
                Start Building Now
              </CustomButton>
            </div>

            <div className="relative z-50 mb-6 flex justify-center gap-4 md:mb-16">
              <span
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={handlePlayStoreClick}
              >
                <PlayStore
                  width={180}
                  height={52}
                  className="h-[23px] w-20 md:h-[52px] md:w-[180px]"
                />
              </span>
              <div
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={handleAppStoreClick}
              >
                <AppStore
                  width={181}
                  height={52}
                  className="h-[23px] w-20 md:h-[52px] md:w-[181px]"
                />
              </div>
            </div>
          </div>

          <div className="relative z-50 flex w-full flex-col items-center justify-center gap-8 md:flex-row md:justify-between">
            <div className="flex flex-wrap justify-center gap-3 md:gap-8">
              {FOOTER_NAVIGATION.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => handleFooterLinkClick(item.label, item.href)}
                    className="hover:text-secondary-lime h3-body1-medium font-secondary relative z-50 hidden cursor-pointer items-center gap-2 text-white lg:flex"
                  >
                    {item.label}
                  </Link>
                  <Link
                    href={item.href}
                    onClick={() => handleFooterLinkClick(item.label, item.href)}
                    className="hover:text-secondary-lime h4-body2-regular font-secondary relative z-50 flex cursor-pointer items-center gap-2 text-white lg:hidden"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>

            {/* Social Media Links */}
            <div className="relative z-50 flex justify-center gap-6">
              {SOCIAL_MEDIA_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${item.name} page`}
                  onClick={() => handleSocialClick(item.name, item.href)}
                  className="relative z-50 cursor-pointer transition-opacity hover:opacity-80"
                >
                  <item.icon
                    height={32}
                    width={32}
                    className={`h-3 w-3 md:h-8 md:w-8 ${
                      item.name === 'YouTube' || item.name === 'Reddit' || item.name === 'Facebook'
                        ? 'h-4 w-4 md:h-8 md:w-8 lg:h-9 lg:w-9'
                        : ''
                    }`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="h-[1px] bg-white/50" />

        <div className="relative z-50 mx-auto w-full px-[16px] lg:px-[50px]">
          <div className="mb-8 flex w-full flex-col items-center justify-center md:flex-row md:justify-between md:gap-8">
            <span>
              <Image
                className="h-[21px] w-auto md:h-[46px]"
                height={46}
                width={223}
                src={CapCons}
                alt="CapCons Logo"
              />
            </span>
            <div className="h5-body3-regular hidden text-center text-white lg:block">
              Copyright © 2025 Cacons Analytics Private Ltd. All rights
              reserved.
            </div>
            <div className="mt-3 block text-center text-[12px] text-white opacity-50 lg:hidden">
              Copyright © 2025 Cacons Analytics Private Ltd. All rights
              reserved.
            </div>
          </div>
        </div>

        <div className="bg-footer-gradient pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-[375px] w-full" />
      </footer>
    </div>
  );
};

export default Footer;
