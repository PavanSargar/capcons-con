'use client';

import { Close } from '@/assets/icons';

import React, { useEffect, useState } from 'react';

import Link from 'next/link';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../ui/accordion';
import ResourceMenuContent from '../mega-menu/resource-menu-content';
import { navigationItems } from './navigation-config';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MobileMenuItemCardProps {
  title: string;
  isAccordion?: boolean;
  children?: React.ReactNode;
  href?: string;
  onClose?: () => void;
}

const MobileMenuItemCard = ({
  title,
  isAccordion,
  children,
  href,
  onClose,
}: MobileMenuItemCardProps) => {
  if (isAccordion) {
    return (
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value={title} className="border-none">
          <AccordionTrigger className="font-primary flex w-full items-center justify-between rounded-[8px] bg-[#39089D1A] px-4 py-2 hover:no-underline">
            <span className="text-primary text-[16px] leading-[20px] font-bold">
              {title}
            </span>
          </AccordionTrigger>
          <AccordionContent className="py-3">{children}</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }

  const handleClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <Link href={href || '/'} className="w-full" onClick={handleClick}>
      <div className="font-primary flex w-full items-center justify-between rounded-[8px] bg-[#39089D1A] px-4 py-2">
        <span className="text-primary text-[16px] leading-[20px] font-bold">
          {title}
        </span>
      </div>
    </Link>
  );
};

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowMobileMenu(true);
      setTimeout(() => {
        setIsMobileMenuOpen(true);
      }, 100);
    } else {
      setIsMobileMenuOpen(false);
      setTimeout(() => {
        setShowMobileMenu(false);
      }, 500);
    }
  }, [isOpen]);

  const handleClose = () => {
    onClose();
  };

  if (!showMobileMenu) {
    return null;
  }

  return (
    <>
      <div
        className={`bg-primary-blue-gem fixed top-0 right-0 left-0 z-50 transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <Close
          color="#ECECEC"
          width={24}
          height={24}
          className="absolute top-2 right-2 cursor-pointer"
          onClick={handleClose}
          aria-label="Close mobile menu"
        />
        <div className="hide-scrollbar relative z-50 mt-[33px] flex h-[calc(100vh-33px)] w-full flex-col items-start gap-4 overflow-y-scroll rounded-t-[36px] bg-white px-4 py-9">
          {navigationItems.map((item) => {
            if (item.hasDropdown && item.label === 'Resources') {
              return (
                <MobileMenuItemCard
                  key={item.label}
                  title={item.label}
                  isAccordion
                >
                  <ResourceMenuContent onClose={handleClose} />
                </MobileMenuItemCard>
              );
            }

            return (
              <MobileMenuItemCard
                key={item.label}
                title={item.label}
                href={item.mobileHref || item.href || '/'}
                onClose={handleClose}
              />
            );
          })}
        </div>
      </div>

      {/* Overlay  */}
      <>
        <div
          className="fixed top-0 right-0 left-0 z-50 h-[33px] md:hidden"
          onClick={handleClose}
        />
        {/* Main overlay  */}
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden"
          onClick={handleClose}
        />
      </>
    </>
  );
};

export default MobileMenu;
