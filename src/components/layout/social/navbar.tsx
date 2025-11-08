'use client';

import React, { useState } from 'react';

import { useIsMobile } from '@/lib/hooks/use-is-mobile';

import { menuItems } from './constants';
import DesktopNavbar from './desktop-navbar';
import MobileNavbar from './mobile-navbar';
import MobileSidebar from './mobile-sidebar';

type Props = {};

const SocialNavbar = (props: Props) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return isMobile ? (
    <>
      <MobileNavbar isOpen={isMobileMenuOpen} onToggle={handleMobileMenuToggle} />
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onToggle={handleMobileMenuToggle}
        menuItems={menuItems}
      />
    </>
  ) : (
    <DesktopNavbar />
  );
};

export default SocialNavbar;
