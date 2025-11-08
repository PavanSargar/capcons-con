import { Close } from '@/assets/icons';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

const icons = {
  facebook: getImageUrl('marketing/facebook.svg'),
  twitter: getImageUrl('marketing/twitter.svg'),
  linkedin: getImageUrl('marketing/linkedin.svg'),
  reddit: getImageUrl('marketing/reddit.svg'),
  instagram: getImageUrl('marketing/instagram.svg'),
  youtube: getImageUrl('marketing/youtube.svg'),
};

interface SharePopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
}

const SharePopup = ({ isOpen, onClose, title, url }: SharePopupProps) => {
  const [notification, setNotification] = useState<string>('');
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => {
        setShowNotification(false);
        setNotification('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  if (!isOpen) return null;

  const showToast = (message: string) => {
    setNotification(message);
    setShowNotification(true);
  };

  const shareOnPlatform = (platform: string) => {
    const encodedTitle = encodeURIComponent(title);
    const encodedUrl = encodeURIComponent(url);
    let shareUrl = '';

    sendGTMEvent({
      event:
        platform === 'twitter'
          ? GTM_EVENTS.SOCIAL.SHARE_TWITTER
          : platform === 'facebook'
            ? GTM_EVENTS.SOCIAL.SHARE_FACEBOOK
            : platform === 'linkedin'
              ? GTM_EVENTS.SOCIAL.SHARE_LINKEDIN
              : platform === 'instagram'
                ? GTM_EVENTS.SOCIAL.SHARE_INSTAGRAM
                : GTM_EVENTS.ENGAGEMENT.BLOG_SHARE,
      social_platform: platform,
      content_title: title,
      content_url: url,
      share_method: 'popup',
    });

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case 'reddit':
        shareUrl = `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct URL sharing, so we'll copy to clipboard
        navigator.clipboard.writeText(`${title} - ${url}`);
        showToast(
          'Link copied to clipboard! You can now paste it in your Instagram story or bio.'
        );
        return;
      case 'youtube':
        // YouTube doesn't support direct sharing, copy to clipboard
        navigator.clipboard.writeText(`${title} - ${url}`);
        showToast('Link copied to clipboard!');
        return;
      default:
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  const copyToClipboard = () => {
    sendGTMEvent({
      event: GTM_EVENTS.CTA.COPY_LINK,
      content_title: title,
      content_url: url,
      copy_method: 'popup',
    });
    navigator.clipboard.writeText(url);
    showToast('Link copied to clipboard!');
  };

  return (
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative mx-4 w-full max-w-md rounded-lg bg-white p-6">
        {/* Toast Notification */}
        {showNotification && (
          <div className="bg-success text-success-foreground absolute top-[-60px] left-1/2 z-10 -translate-x-1/2 transform rounded-lg px-4 py-2 text-sm font-medium shadow-lg">
            {notification}
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-primary text-lg font-semibold">
            Share this blog
          </h3>
          <button
            onClick={onClose}
            className="rounded-full p-1 transition-colors hover:bg-gray-100"
          >
            <Close height={24} width={24} color="#2E134D" />
          </button>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-4">
          <button
            onClick={() => shareOnPlatform('facebook')}
            className="flex flex-col items-center rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <Image src={icons.facebook} alt="Facebook" width={40} height={40} />
            <span className="mt-2 text-sm text-gray-700">Facebook</span>
          </button>

          <button
            onClick={() => shareOnPlatform('twitter')}
            className="flex flex-col items-center rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <Image src={icons.twitter} alt="Twitter" width={40} height={40} />
            <span className="mt-2 text-sm text-gray-700">X</span>
          </button>

          <button
            onClick={() => shareOnPlatform('linkedin')}
            className="flex flex-col items-center rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <Image src={icons.linkedin} alt="LinkedIn" width={40} height={40} />
            <span className="mt-2 text-sm text-gray-700">LinkedIn</span>
          </button>

          <button
            onClick={() => shareOnPlatform('reddit')}
            className="flex flex-col items-center rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <Image src={icons.reddit} alt="Reddit" width={40} height={40} />
            <span className="mt-2 text-sm text-gray-700">Reddit</span>
          </button>

          <button
            onClick={() => shareOnPlatform('instagram')}
            className="flex flex-col items-center rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <Image
              src={icons.instagram}
              alt="Instagram"
              width={40}
              height={40}
            />
            <span className="mt-2 text-sm text-gray-700">Instagram</span>
          </button>

          <button
            onClick={() => shareOnPlatform('youtube')}
            className="flex flex-col items-center rounded-lg p-3 transition-colors hover:bg-gray-50"
          >
            <Image src={icons.youtube} alt="YouTube" width={40} height={40} />
            <span className="mt-2 text-sm text-gray-700">YouTube</span>
          </button>
        </div>

        <div className="border-t pt-4">
          <button
            onClick={copyToClipboard}
            className="bg-primary hover:bg-primary/90 w-full rounded-lg px-4 py-2 text-white transition-colors"
          >
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
};

export default SharePopup;
