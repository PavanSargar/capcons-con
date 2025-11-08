import React from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { CustomButton } from '@/components/custom';
import { Input } from '@/components/ui/input';

import { cn, getImageUrl } from '@/lib';

type Props = {};

const CreatePostCard = (props: Props) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div
      className={cn(
        'font-secondary flex h-[60px] lg:h-[72px] 2xl:h-[80px] w-full items-center gap-2 rounded-[16px] border border-[#E2D9ED] bg-white p-2 lg:p-6',
        isDark && 'bg-[#252327] border-transparent'
      )}
    >
      <Image
        src={getImageUrl('marketing/blogs/dummy-avatar.png')}
        alt="create post card"
        width={32}
        height={32}
      />
      <Input
        className={cn(
          'h-full flex-1 border-none px-1 lg:pr-2 lg:pl-2 bg-transparent shadow-none text-sm lg:text-base 2xl:text-[18px] outline-none placeholder:text-[#A1A0A0] focus:border-none focus:ring-0! focus:ring-offset-0! focus:outline-none! active:border-none! active:ring-0! active:outline-none!',
          isDark && 'placeholder:text-[#A1A0A0] text-white bg-transparent'
        )}
        placeholder="Tell your friends your thoughts, CapCons."
      />
      <CustomButton
        variant="secondary"
        className={cn(
          'lg:h-[40px] h-[32px] 2xl:h-[48px] w-fit px-[1.5rem] py-[1rem]',
          isDark && 'bg-social-secondary-lime text-social-light-text-1'
        )}
      >
        Post
      </CustomButton>
    </div>
  );
};

export default CreatePostCard;
