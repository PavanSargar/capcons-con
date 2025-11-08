'use client';

import React from 'react';

import CustomPagination from '@/components/custom/custom-pagination';

import CommentBox from './comment-box';
import LoveThisRead from './love-this-read';

interface MainContentProps {
  content: string;
  isCommentsEnabled: boolean;
  blogTitle?: string;
}

const MainContent = ({
  content,
  isCommentsEnabled,
  blogTitle,
}: MainContentProps) => {
  return (
    <div className="flex w-full flex-col gap-[48px] lg:col-span-8 xl:gap-[40px] 2xl:gap-[48px]">
      <div
        dangerouslySetInnerHTML={{ __html: content }}
        className="text-editor"
      />
      <LoveThisRead blogTitle={blogTitle} />
      {isCommentsEnabled && <CommentBox />}
      {/* <CustomPagination
        className="flex items-center justify-start"
        currentPage={1}
        totalPages={10}
        onPageChange={() => {}}
      /> */}
    </div>
  );
};

export default MainContent;
