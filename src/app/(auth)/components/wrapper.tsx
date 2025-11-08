import React from 'react';

import Image from 'next/image';

import { cn, getImageUrl } from '@/lib/utils';

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
  screen?: 'login' | 'signup' | 'forgot-password';
}

const Wrapper = ({ children, className, screen }: WrapperProps) => {
  const isLogin = screen === 'login';
  const isSignup = screen === 'signup';
  const isForgotPassword = screen === 'forgot-password';

  return (
    <div className="flex min-h-screen overflow-hidden bg-black">
      <div
        className={cn(
          'hide-scrollbar h-screen w-full overflow-y-scroll lg:w-5/12',
          'px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 xl:px-16 2xl:px-20',
          isForgotPassword && 'overflow-hidden'
        )}
      >
        <Image
          src={getImageUrl('marketing/capcons-logo.svg')}
          alt="CapCons Logo"
          width={217}
          height={32}
          className={cn(
            'mb-6 h-[48px] object-contain sm:mb-8 sm:h-[56px] lg:mb-0 lg:h-[62px]',
            isSignup && 'lg:mb-[42px]'
          )}
        />
        <div
          className={cn(
            'hide-scrollbar mx-auto flex w-full max-w-lg lg:mx-0',
            isLogin &&
              'mt-8 min-h-[calc(100vh-120px)] items-center justify-center sm:mt-12 sm:min-h-[calc(100vh-140px)] lg:mt-20 lg:min-h-auto',
            !isLogin && 'items-start',
            isForgotPassword && '-mt-20 flex h-screen items-center'
          )}
        >
          <div className={cn('w-full', className)}>{children}</div>
        </div>
      </div>
      <div className="relative hidden h-screen w-10/12! overflow-hidden lg:block">
        <video
          className="h-full w-full object-cover"
          src={getImageUrl('marketing/auth/auth-screen-video.mp4')}
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => {
            console.error('Video failed to load:', e);
          }}
        />
      </div>
    </div>
  );
};

export default Wrapper;
