'use client';

import React from 'react';

import { useIsMobile } from '@/lib/hooks/use-is-mobile';

import { menuItems } from './constants';
import DesktopSidebar from './desktop-sidebar';

const FeedLeftSidebarMenu = () => {
  const isMobile = useIsMobile();

  if (!isMobile) return <DesktopSidebar menuItems={menuItems} />;

  return null;
};

export default FeedLeftSidebarMenu;
