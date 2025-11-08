'use client';

import React from 'react';
import ResourceMenuContent from './resource-menu-content';

interface ResourceMegaMenuProps {
  isOpen: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const ResourceMegaMenu = ({
  isOpen,
  onMouseEnter,
  onMouseLeave,
}: ResourceMegaMenuProps) => {
  return (
    <div
      className={`absolute font-secondary top-full lg:h-fit left-0 mt-8 lg:w-[500px] xl:w-[580px] 2xl:mt-2 2xl:w-[640px] transform transition-all duration-300 ease-out z-[60] ${
        isOpen
          ? 'visible scale-100 opacity-100'
          : 'invisible scale-95 opacity-0'
      }`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <ResourceMenuContent />
    </div>
  );
};

export default ResourceMegaMenu;
