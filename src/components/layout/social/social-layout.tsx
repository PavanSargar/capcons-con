import React from 'react';

import FeedLeftSidebarMenu from './feed-left-sidebar-menu';
import FeedRightSidebar from './feed-right-sidebar';
import SocialNavbar from './navbar';

interface SocialLayoutProps {
  children: React.ReactNode;
}

const SocialLayout = ({ children }: SocialLayoutProps) => {
  return (
    <div className="bg-social-background min-h-screen">
      <SocialNavbar />
      <div className="relative">
        {/* Fixed Left Sidebar */}
        <div className="font-secondary">
          <FeedLeftSidebarMenu />
        </div>

        {/* Main Content Area */}
        <div className="mx-auto mt-4 w-full lg:pr-[404px] lg:pl-[294px] p-[1rem] ">
          {children}
        </div>

        {/* Fixed Right Sidebar */}
        <div className="font-secondary">
          <FeedRightSidebar />
        </div>
      </div>
    </div>
  );
};

export default SocialLayout;
