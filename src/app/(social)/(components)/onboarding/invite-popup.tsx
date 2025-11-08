'use client';

import { getImageUrl } from '@/lib';

import React, { useState } from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { Copy, Mail, Share2 } from 'lucide-react';

import { CustomButton } from '@/components/custom/custom-button';

import { getUserId } from '@/lib/cookies';
import { copyToClipboard } from '@/lib/utils/social/clipboard';

type Props = {
  onSkip?: () => void;
  onInviteNow?: () => void;
};

const InvitePopup = ({ onSkip, onInviteNow }: Props) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [showCopied, setShowCopied] = useState(false);
  const userId = getUserId();

  const handleShare = () => {};

  const handleInviteNow = async () => {
    const inviteLink = `${process.env.NEXT_PUBLIC_SITE_URL}/${userId}?invite=true`;
    const success = await copyToClipboard(inviteLink);

    if (success) {
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    }
  };

  return (
    <div className="3xl:h-[856px] font-secondary 3xl:w-[496px] font-secondary relative lg:h-auto lg:w-[380px] xl:h-[656px] xl:w-[396px]">
      <div className="bg-social-primary-blue-gem 3xl:h-[296px] border-social-input-border-color relative flex flex-col justify-between overflow-hidden rounded-t-[1rem] border border-y lg:h-[160px] xl:h-[250px]">
        <Image
          src={getImageUrl('social/invite-popup-vector.svg')}
          alt="Invite Popup Vector"
          width={496}
          height={296}
          className="absolute inset-0 -top-1/2 h-full w-full object-contain"
        />
        <div />
        <div className="text relative z-10 mb-[32px] flex w-full flex-col items-center justify-center gap-2 px-6 text-center">
          <span className="text-dark-text-1 flex items-center gap-2 text-[20px] font-medium">
            Invite and Earn upto <strong>1000 pts</strong>
            <Image
              alt=""
              src={getImageUrl('social/coin.svg')}
              height={20}
              width={20}
            />
          </span>
          <span className="text-dark-text-1 h5-body3-regular font-secondary w-10/12 leading-[20px]!">
            Invite your friends to join and earn rewards when they sign up!
          </span>
        </div>
      </div>

      <div className="border-social-input-border-color bg-social-background-quinary flex min-h-[400px] w-full flex-col justify-between rounded-b-[1rem] border border-t-0 p-[20px] lg:min-h-[320px] lg:p-[24px] dark:border-transparent">
        {/* Content Container */}
        <div className="flex-1">
          <div className="mb-4">
            <h3
              className={`mb-3 text-[20px] leading-[28px] font-medium ${
                isDark
                  ? 'text-social-text-primary'
                  : 'text-social-primary-2-blue'
              }`}
            >
              How does it Work?
            </h3>

            <div className="mb-2 flex items-start gap-3">
              <div
                className={`flex h-[36px] w-[36px] flex-shrink-0 items-center justify-center rounded-[34px] border bg-transparent text-[11px] font-medium lg:text-[12px] ${
                  isDark
                    ? 'border-social-input-border-color text-social-text-primary'
                    : 'border-social-light-text-2 text-social-primary'
                }`}
              >
                01
              </div>
              <div className="flex-1">
                <p className="text-social-text-primary text-[13px] font-medium lg:text-[14px]">
                  Invite your friends using your Referral Code
                </p>
              </div>
            </div>

            <div className="mb-2 flex items-start gap-3">
              <div
                className={`flex h-[36px] w-[36px] flex-shrink-0 items-center justify-center rounded-[34px] border bg-transparent text-[11px] font-medium lg:text-[12px] ${
                  isDark
                    ? 'border-social-input-border-color text-social-text-primary'
                    : 'border-social-light-text-2 text-social-primary'
                }`}
              >
                02
              </div>
              <div className="flex-1">
                <p className="text-social-text-primary mb-1 text-[13px] font-medium lg:text-[14px]">
                  When they sign up on CapCons
                </p>
                <div className="flex gap-2">
                  <span className="bg-social-badge-bg text-social-badge-text flex items-center justify-center gap-[8px] rounded px-[8px] py-[4px] text-[14px] leading-[24px] font-semibold">
                    You get 5 pts
                  </span>
                  <span className="bg-social-badge-bg text-social-badge-text flex items-center justify-center gap-[8px] rounded px-[8px] py-[4px] text-[14px] leading-[24px] font-semibold">
                    They get 3 pts
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-4 flex items-start gap-3">
              <div
                className={`flex h-[36px] w-[36px] flex-shrink-0 items-center justify-center rounded-[34px] border bg-transparent text-[11px] font-medium lg:text-[12px] ${
                  isDark
                    ? 'border-social-input-border-color text-social-text-primary'
                    : 'border-social-light-text-2 text-social-primary'
                }`}
              >
                03
              </div>
              <div className="flex-1">
                <p className="text-social-text-primary text-[13px] font-medium lg:text-[14px]">
                  Every time your friends earn, you get Paid too
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <div className="mb-3">
            <CustomButton
              variant="secondary"
              onClick={handleInviteNow}
              size="sm"
              className="bg-social-accent hover:bg-social-accent-hover text-social-accent-foreground w-full py-[8px] text-center text-[18px] leading-[28px] font-medium lg:py-[12px]"
            >
              {showCopied ? 'Copied Invite Link' : 'Invite Now'}
            </CustomButton>
          </div>

          <div className="text-center">
            <button
              onClick={handleSkip}
              className="text-social-text-secondary w-full text-right text-[18px] leading-[28px] font-medium underline transition-opacity hover:opacity-80"
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvitePopup;
