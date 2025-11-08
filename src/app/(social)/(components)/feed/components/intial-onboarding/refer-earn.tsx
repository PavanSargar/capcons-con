import React, { useState } from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { getUserId } from '@/lib/cookies';
import { cn, getImageUrl } from '@/lib/utils';
import { copyToClipboard } from '@/lib/utils/social/clipboard';

type Props = {};

const ReferEarn = (props: Props) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const userId = getUserId();
  const inviteLink = `${process.env.NEXT_PUBLIC_SITE_URL}/${userId}?invite=true`;
  const [showCopied, setShowCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(inviteLink);
    if (success) {
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <h2
        className={cn(
          'mb-12 text-center text-2xl font-bold',
          isDark ? 'text-social-text-primary-light' : 'text-social-primary'
        )}
      >
        Refer and Earn
      </h2>

      <div className="flex items-center justify-between gap-20">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-lime-400">
            <Image
              src={getImageUrl('social/third-party.svg')}
              alt="Ask Friends"
              width={80}
              height={80}
            />
          </div>
          <div className="max-w-xs">
            <p
              className={cn(
                'leading-relaxed',
                isDark ? 'text-social-dark-text-2' : 'text-gray-700'
              )}
            >
              Ask your friends to
              <br />
              sign up on Capcons using
              <br />
              below{' '}
              <span
                className={cn(
                  'font-semibold',
                  isDark ? 'text-social-text-primary-light' : 'text-gray-700'
                )}
              >
                referral link
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-lime-400">
            <Image
              src={getImageUrl('social/token.svg')}
              alt="Earn Coins"
              width={80}
              height={80}
            />
          </div>
          <div className="max-w-xs">
            <p
              className={cn(
                'leading-relaxed',
                isDark ? 'text-social-dark-text-2' : 'text-gray-700'
              )}
            >
              For each friend who signs up
              <br />
              you and your friend can benefit
              <br />a bonus of{' '}
              <span
                className={cn(
                  'font-semibold',
                  isDark ? 'text-social-text-primary-light' : 'text-gray-700'
                )}
              >
                25 coins
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <div
          role="button"
          onClick={handleCopy}
          className={cn(
            'inline-flex cursor-pointer items-center rounded-full px-6 py-3',
            isDark ? 'bg-social-dark-bg-2' : 'bg-gray-100'
          )}
        >
          <span
            className={cn(
              'mr-3',
              isDark ? 'text-social-dark-text-2' : 'text-gray-600'
            )}
          >
            Your referral link:
          </span>
          <span
            className={cn(
              'font-medium',
              isDark ? 'text-social-text-primary-light' : 'text-purple-600'
            )}
          >
            {showCopied
              ? 'Copied!'
              : `${process.env.NEXT_PUBLIC_SITE_URL}/user?invite=true`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReferEarn;
