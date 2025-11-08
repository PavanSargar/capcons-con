'use client';

import { Share } from '@/assets/icons';

import React, { useState } from 'react';

import SharePopup from '@/components/share-popup';
import { Button } from '@/components/ui/button';

interface LoveThisReadProps {
  blogUrl?: string;
  blogTitle?: string;
}

const LoveThisRead = ({ blogUrl, blogTitle }: LoveThisReadProps) => {
  const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);

  const openSharePopup = () => {
    setIsSharePopupOpen(true);
  };

  const closeSharePopup = () => {
    setIsSharePopupOpen(false);
  };

  // Get current URL if blogUrl is not provided
  const currentUrl =
    blogUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const title = blogTitle || 'Check out this blog post!';

  return (
    <div className="flex w-full flex-col items-center justify-between gap-[20px] rounded-[28px] bg-[#F6F6F6] px-[36px] py-6 lg:flex-row lg:gap-6 xl:gap-5 xl:px-[30px] xl:py-5 2xl:gap-6 2xl:px-[36px] 2xl:py-6">
      <div className="flex flex-col gap-2 lg:gap-[12px] xl:gap-[10px] 2xl:gap-[12px]">
        {/* Mobile */}
        <h3 className="font-secondary text-primary h6-body4-bold text-center lg:hidden">
          Love This Read?
        </h3>
        {/* Desktop */}
        <h3 className="font-secondary text-primary h3-body1-bold hidden text-center lg:block">
          Love This Read?
        </h3>
        <p className="font-secondary text-primary h5-body3-medium text-center">
          Share it with your friends!
        </p>
      </div>
      {/* Mobile */}
      <Button
        variant="ghost"
        onClick={openSharePopup}
        className="bg-secondary-lime text-primary font-secondary h6-body4-medium flex h-[34px] w-fit items-center gap-[10px] rounded-[24px] px-[16px] py-[8px] lg:hidden"
      >
        <Share className="text-primary h-[24px] w-[24px]" color="#2E134D" />
        Share this blog
      </Button>
      {/* Desktop */}
      <Button
        variant="ghost"
        onClick={openSharePopup}
        className="bg-secondary-lime text-primary font-secondary h3-body1-medium hidden h-[50px] w-[240px] w-fit items-center gap-[10px] rounded-[24px] px-[16px] py-[8px] lg:flex xl:h-[44px] xl:w-[210px] xl:gap-[8px] xl:px-[14px] xl:py-[7px] 2xl:h-[50px] 2xl:w-[240px] 2xl:gap-[10px] 2xl:px-[16px] 2xl:py-[8px]"
      >
        <Share className="text-primary h-[24px] w-[24px]" color="#2E134D" />
        Share this blog
      </Button>

      <SharePopup
        isOpen={isSharePopupOpen}
        onClose={closeSharePopup}
        title={title}
        url={currentUrl}
      />
    </div>
  );
};

export default LoveThisRead;
