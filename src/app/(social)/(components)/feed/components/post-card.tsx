import { memo } from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreVertical,
  Repeat,
  Share,
} from 'lucide-react';

import { CustomButton } from '@/components/custom';

import { cn, getImageUrl } from '@/lib';

interface PostCardProps {
  index: number;
}

const PostCard = ({ index }: PostCardProps) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-between gap-3 rounded-[1rem] border border-[#E2D9ED] bg-white p-2 lg:p-4',
        index === 0 && 'rounded-t-none',
        isDark && 'border-transparent bg-[#252327]'
      )}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-1">
          <Image
            src={getImageUrl('marketing/blogs/dummy-avatar.png')}
            alt="create post card"
            width={50}
            height={50}
            className="rounded-full"
          />
          <div>
            <span
              className={cn(
                'font-secondary block text-sm leading-[24px] font-medium text-[#363737] lg:text-lg 2xl:text-xl',
                isDark && 'text-social-dark-text-1'
              )}
            >
              Gretchen Liang
            </span>
            <span
              className={cn(
                'font-secondary block text-xs leading-[20px] text-[#8A8A8A] lg:text-sm 2xl:text-base',
                isDark && 'text-social-dark-text-2'
              )}
            >
              @gretchenliang
            </span>
          </div>
        </div>
        <span role="button" className="lg:hidden">
          <MoreVertical className="h-6 w-6" />
        </span>
        <CustomButton
          variant="secondary"
          size="sm"
          className={cn(
            'hidden rounded-full border border-transparent px-4! py-2! text-sm font-medium transition-all duration-300 lg:block',
            isDark
              ? 'text-secondary-lime hover:bg-secondary-lime/80 hover:text-light-text-1 border-secondary-lime bg-transparent'
              : 'bg-primary-blue-gem hover:bg-primary-blue-gem/80 border-primary-blue-gem text-white'
          )}
        >
          Follow
        </CustomButton>
      </div>
      <div className="text-left">
        <span
          className={cn(
            'font-secondary line-clamp-2 text-xs leading-[20px] text-[#222] lg:text-sm 2xl:text-base',
            isDark && 'text-social-dark-text-1'
          )}
        >
          This image showcases a stunning sunset over the ocean, with a tree
          perfectly framing the sun at its center. The sky is painted in deep
          purples and fiery pinks, creating a surreal and breathtaking scene.
        </span>
        <span
          className={cn(
            'text-social-primary-2-blue font-secondary text-xs leading-[18px] lg:text-sm 2xl:text-base',
            isDark && 'text-social-secondary-lime'
          )}
        >
          #tourism, #landscape
        </span>
      </div>
      <div className="font-secondary flex w-full flex-col gap-3">
        <Image
          src={getImageUrl('social/feed/post-image-1.png')}
          alt="post image"
          width={600}
          height={600}
          className="w-full"
        />
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center lg:gap-4 gap-2 2xl:gap-6">
            <div className="flex items-center gap-1">
              <Heart
                className={cn(
                  'h-[20px] w-[20px] text-[#2C1B3D] lg:h-[28px] lg:w-[28px]',
                  isDark && 'text-social-dark-text-1'
                )}
              />
              <span
                className={cn(
                  'text-social-light-text-1 text-xs lg:text-sm 2xl:text-base',
                  isDark && 'text-social-dark-text-1'
                )}
              >
                100
              </span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle
                className={cn(
                  'h-[20px] w-[20px] text-[#2C1B3D] lg:h-[28px] lg:w-[28px]',
                  isDark && 'text-social-dark-text-1'
                )}
              />
              <span
                className={cn(
                  'text-social-light-text-1 text-xs lg:text-sm 2xl:text-base',
                  isDark && 'text-social-dark-text-1'
                )}
              >
                100
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Share
                className={cn(
                  'h-[20px] w-[20px] text-[#2C1B3D] lg:h-[28px] lg:w-[28px]',
                  isDark && 'text-social-dark-text-1'
                )}
              />
              <span
                className={cn(
                  'text-social-light-text-1 text-xs lg:text-sm 2xl:text-base',
                  isDark && 'text-social-dark-text-1'
                )}
              >
                100
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Repeat
                className={cn(
                  'h-[20px] w-[20px] text-[#2C1B3D] lg:h-[28px] lg:w-[28px]',
                  isDark && 'text-social-dark-text-1'
                )}
              />
              <span
                className={cn(
                  'text-social-light-text-1 text-xs lg:text-sm 2xl:text-base',
                  isDark && 'text-social-dark-text-1'
                )}
              >
                100
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bookmark
              className={cn(
                'h-[20px] w-[20px] text-[#2C1B3D] lg:h-[28px] lg:w-[28px]',
                isDark && 'text-social-dark-text-1'
              )}
            />
            <span
              className={cn(
                'text-social-light-text-1 text-xs lg:text-sm 2xl:text-base',
                isDark && 'text-social-dark-text-1'
              )}
            >
              100
            </span>
          </div>
        </div>
        <span
          className={cn(
            'text-dark-bg-2 font-secondary text-[10px] leading-[16px] font-light lg:text-xs 2xl:text-sm',
            isDark && 'text-social-dark-text-2'
          )}
        >
          Published on 14 may 24 at 1:30 pm
        </span>
      </div>
    </div>
  );
};

export default memo(PostCard);
