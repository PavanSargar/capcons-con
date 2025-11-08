'use client';

import { Facebook, Share } from '@/assets/icons';

import React, { useState } from 'react';

import SharePopup from '@/components/share-popup';

import { formatDate } from '@/lib/utils';

interface BlogHeaderProps {
  title: string;
  publication_date: string;
}

const BlogHeader = ({ title, publication_date }: BlogHeaderProps) => {
  const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);

  const shareOnFacebook = () => {
    const currentUrl = window.location.href;
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const openSharePopup = () => {
    setIsSharePopupOpen(true);
  };

  const closeSharePopup = () => {
    setIsSharePopupOpen(false);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2 lg:gap-3">
          {/* Mobile */}
          <h1 className="text-primary font-primary h2-subheading-bold leading-[20px] lg:hidden">
            {title}
          </h1>
          {/* Desktop */}
          <h1 className="text-primary font-primary h0-marketing-heading-bold hidden lg:block xl:w-10/12 lg:w-9/12">
            {title}
          </h1>
          {/* Mobile */}
          <span className="font-primary text-secondary-orange h6-body4-medium lg:hidden">
            {formatDate(publication_date)}
          </span>
          {/* Desktop */}
          <span className="font-primary text-secondary-orange h2-subheading-bold hidden lg:block">
            {formatDate(publication_date)}
          </span>
        </div>
        
        <div className="flex items-center">
          {/* Mobile Share */}
          <button
            onClick={openSharePopup}
            className="transition-opacity hover:opacity-80 lg:hidden"
            aria-label="Share to other platforms"
          >
            <Share height={20} width={20} color="#2E134D" />
          </button>
          {/* Desktop Share */}
          <button
            onClick={openSharePopup}
            className="transition-opacity hover:opacity-80 cursor-pointer hidden lg:block"
            aria-label="Share to other platforms"
          >
            <Share height={50} width={50} color="#808080" />
          </button>
        </div>
      </div>

      <SharePopup
        isOpen={isSharePopupOpen}
        onClose={closeSharePopup}
        title={title}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />
    </>
  );
};

export default BlogHeader;
