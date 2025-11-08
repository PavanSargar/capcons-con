'use client';

import { getImageUrl } from '@/lib';

import React, { useCallback, useEffect, useState } from 'react';

import Image from 'next/image';

interface VerifySuccessPopupProps {
  isVisible: boolean;
  onClose: () => void;
}

const VerifySuccessPopup: React.FC<VerifySuccessPopupProps> = ({
  isVisible,
  onClose,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  const handleClose = useCallback(() => {
    setIsAnimating(false);
    setTimeout(() => {
      setShouldRender(false);
        onClose();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
      const showTimer = setTimeout(() => {
        setIsAnimating(true);
      }, 10);

      const closeTimer = setTimeout(() => {
        handleClose();
      }, 4000);

      return () => {
        clearTimeout(showTimer);
        clearTimeout(closeTimer);
      };
    }
  }, [isVisible, handleClose]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#E8E3F2] transition-all duration-300 ${
        isAnimating
          ? 'bg-black/50 opacity-100 backdrop-blur-sm'
          : 'bg-black/0 opacity-0 backdrop-blur-none'
      }`}
      onClick={handleClose}
    >
      <div
        className={`4xl:h-[700px] relative h-[500px] w-full max-w-sm transform transition-all duration-300 ease-out lg:h-[500px] 2xl:h-[600px] ${
          isAnimating
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-4 scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-4 flex h-full flex-col justify-center">
          <div className="rounded-t-[36px] border border-gray-100 bg-[#E8E3F2] p-8 text-center shadow-2xl">
            <h1 className="text-social-primary-2-blue font-primary mb-6 animate-pulse text-3xl font-bold">
              Awesome!
            </h1>

            <div className="4xl:w-72 4xl:h-72 relative mx-auto h-48 w-48 lg:h-56 lg:w-56 2xl:h-64 2xl:w-64">
              <Image
                src={getImageUrl('social/verify-success.png')}
                alt="Verification Success"
                className={`h-full w-full object-contain transition-all duration-500 ${
                  isAnimating ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                }`}
                priority
                fill
              />
            </div>
          </div>
          <div className="relative top-[-36px] flex h-[176px] w-full flex-col items-center justify-center rounded-[36px] border border-[#E2D9ED] bg-[#FBFBFB]">
            <p
              className={`font-secondary 3xl:text-[20px] mb-4 leading-[24px] font-medium text-[#2E134D] transition-all delay-200 duration-500 lg:text-[1rem] ${
                isAnimating
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              }`}
            >
              Your OTP Verification is Approved!
            </p>

            <p
              className={`text-social-primary-2-blue font-primary text-2xl font-bold transition-all delay-300 duration-500 ${
                isAnimating
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              }`}
            >
              Welcome to CapCons!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifySuccessPopup;
