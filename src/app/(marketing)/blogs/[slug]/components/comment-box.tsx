'use client';

import { ThubmsUp } from '@/assets/icons';

import React, { useState } from 'react';

import Image from 'next/image';

import { ChevronDown } from 'lucide-react';

import { getImageUrl } from '@/lib/utils';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
  likes: number;
  commentCount: number;
  replies: Comment[];
}

interface CommentBoxData {
  currentUserAvatar?: string;
  comments?: Comment[];
}

// Example comment data
const commentData: CommentBoxData = {
  currentUserAvatar: getImageUrl('marketing/blogs/dummy-avatar.png'),
  comments: [],
};

interface CommentBoxProps {
  currentUserAvatar?: string;
  comments?: Comment[];
}

interface CommentItemProps {
  comment: Comment;
  currentUserAvatar?: string;
  isReply?: boolean;
}

interface NestedReplyItemProps {
  comment: Comment;
  currentUserAvatar?: string;
}

const CommentItem = ({
  comment,
  currentUserAvatar,
  isReply = false,
}: CommentItemProps) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = () => {
    setReplyText('');
    setShowReplyInput(false);
  };

  return (
    <div className="space-y-3 xl:space-y-2.5 2xl:space-y-3">
      <div className="flex items-start gap-2 sm:gap-3 xl:gap-2.5 2xl:gap-3">
        <div className="h-8 w-8 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 sm:h-10 sm:w-10 xl:h-9 xl:w-9 2xl:h-10 2xl:w-10">
          <Image
            src={
              comment.avatar ?? getImageUrl('marketing/blogs/dummy-avatar.png')
            }
            alt={comment.author}
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
            {/* Mobile */}
            <span className="h6-body4-regular truncate font-medium text-gray-900 sm:hidden">
              {comment.author}
            </span>
            {/* Desktop */}
            <span className="h5-body3-regular hidden truncate font-medium text-gray-900 sm:block">
              {comment.author}
            </span>
            {/* Mobile */}
            <span className="h7-extra-small-regular text-gray-500 sm:hidden">
              {comment.timestamp}
            </span>
            {/* Desktop */}
            <span className="h6-body4-regular hidden text-gray-500 sm:block">
              {comment.timestamp}
            </span>
          </div>
          {/* Mobile */}
          <p className="h6-body4-regular break-words text-gray-700 sm:hidden">
            {comment.content}
          </p>
          {/* Desktop */}
          <p className="h5-body3-regular hidden break-words text-gray-700 sm:block">
            {comment.content}
          </p>
          <div className="mt-2 flex items-center gap-3 sm:gap-4 xl:gap-3 2xl:gap-4">
            {/* Mobile */}
            <span className="h7-extra-small-regular text-gray-500 sm:hidden">
              {comment.likes} Likes
            </span>
            <span className="h7-extra-small-regular text-gray-500 sm:hidden">
              {comment.commentCount} Comments
            </span>
            {/* Desktop */}
            <span className="h6-body4-regular hidden text-gray-500 sm:block">
              {comment.likes} Likes
            </span>
            <span className="h6-body4-regular hidden text-gray-500 sm:block">
              {comment.commentCount} Comments
            </span>
          </div>
        </div>
        <button className="p-1 text-orange-400 transition-colors hover:text-orange-500">
          <ThubmsUp className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Add Comment Section */}
      {!isReply && (
        <div className="ml-6 sm:ml-12">
          {!showReplyInput ? (
            <div
              className="cursor-pointer rounded-lg bg-gray-50 p-2 transition-colors hover:bg-gray-100 sm:p-3"
              onClick={() => setShowReplyInput(true)}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="h-6 w-6 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 sm:h-8 sm:w-8">
                  <Image
                    src={
                      currentUserAvatar ||
                      getImageUrl('marketing/blogs/dummy-avatar.png')
                    }
                    alt="Current user"
                    width={32}
                    height={32}
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Mobile */}
                <span className="h6-body4-regular text-gray-500 sm:hidden">
                  Add comment
                </span>
                {/* Desktop */}
                <span className="h5-body3-regular hidden text-gray-500 sm:block">
                  Add comment
                </span>
              </div>
            </div>
          ) : (
            <div className="flex w-full flex-col items-start gap-2 rounded-2xl bg-white p-3 px-3 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.25)] sm:flex-row sm:items-center sm:gap-3 sm:p-3 sm:px-4">
              <div className="h-6 w-6 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 sm:h-8 sm:w-8">
                <Image
                  src={
                    currentUserAvatar ||
                    getImageUrl('marketing/blogs/dummy-avatar.png')
                  }
                  alt="Current user"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Mobile */}
              <input
                type="text"
                placeholder="Write your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="h6-body4-regular w-full flex-1 border-none bg-transparent py-2 text-gray-600 placeholder-gray-400 outline-none sm:hidden"
                autoFocus
              />
              {/* Desktop */}
              <input
                type="text"
                placeholder="Write your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="h5-body3-regular hidden w-auto flex-1 border-none bg-transparent py-0 text-gray-600 placeholder-gray-400 outline-none sm:block"
                autoFocus
              />
              <div className="flex w-full items-center gap-2 sm:w-auto">
                {/* Mobile */}
                <button
                  onClick={handleReplySubmit}
                  disabled={!replyText.trim()}
                  className="h6-body4-regular flex items-center justify-center gap-2 rounded-[35px] bg-[#C6F806] px-4 py-2 font-medium text-black transition-colors hover:bg-[#b5e506] disabled:bg-gray-300 disabled:text-gray-500 sm:hidden"
                >
                  Reply
                </button>
                <button
                  onClick={() => {
                    setShowReplyInput(false);
                    setReplyText('');
                  }}
                  className="h6-body4-regular px-2 text-gray-500 hover:text-gray-700 sm:hidden"
                >
                  Cancel
                </button>
                {/* Desktop */}
                <button
                  onClick={handleReplySubmit}
                  disabled={!replyText.trim()}
                  className="h5-body3-regular flex hidden items-center justify-center gap-2 rounded-[35px] bg-[#C6F806] px-6 py-2 font-medium text-black transition-colors hover:bg-[#b5e506] disabled:bg-gray-300 disabled:text-gray-500 sm:flex"
                >
                  Reply
                </button>
                <button
                  onClick={() => {
                    setShowReplyInput(false);
                    setReplyText('');
                  }}
                  className="h5-body3-regular hidden px-2 text-gray-500 hover:text-gray-700 sm:block"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Render Replies */}
      {comment.replies.length > 0 && (
        <div className="ml-6 space-y-3 sm:ml-12">
          {comment.replies.map((reply) => (
            <NestedReplyItem
              key={reply.id}
              comment={reply}
              currentUserAvatar={currentUserAvatar}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const NestedReplyItem = ({
  comment,
  currentUserAvatar,
}: NestedReplyItemProps) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = () => {
    // Here you would typically handle the reply submission
    console.log('Nested reply submitted:', replyText);
    setReplyText('');
    setShowReplyInput(false);
  };

  return (
    <div className="space-y-3">
      <CommentItem
        comment={comment}
        currentUserAvatar={currentUserAvatar}
        isReply={true}
      />
      {/* Add Comment Section for nested comment */}
      <div>
        {!showReplyInput ? (
          <div
            className="cursor-pointer rounded-lg bg-gray-50 p-2 transition-colors hover:bg-gray-100 sm:p-3"
            onClick={() => setShowReplyInput(true)}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-6 w-6 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 sm:h-8 sm:w-8">
                <Image
                  src={
                    currentUserAvatar ||
                    getImageUrl('marketing/blogs/dummy-avatar.png')
                  }
                  alt="Current user avatar"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Mobile */}
              <span className="h6-body4-regular text-gray-500 sm:hidden">
                Add comment
              </span>
              {/* Desktop */}
              <span className="h5-body3-regular hidden text-gray-500 sm:block">
                Add comment
              </span>
            </div>
          </div>
        ) : (
          <div className="flex w-full flex-col items-start gap-2 rounded-2xl bg-white p-3 px-3 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.25)] sm:flex-row sm:items-center sm:gap-3 sm:p-3 sm:px-4">
            <div className="h-6 w-6 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 sm:h-8 sm:w-8">
              <Image
                src={
                  currentUserAvatar ||
                  getImageUrl('marketing/blogs/dummy-avatar.png')
                }
                alt="Current user"
                width={32}
                height={32}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Mobile */}
            <input
              type="text"
              placeholder="Write your reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="h6-body4-regular w-full flex-1 border-none bg-transparent py-2 text-gray-600 placeholder-gray-400 outline-none sm:hidden"
              autoFocus
            />
            {/* Desktop */}
            <input
              type="text"
              placeholder="Write your reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="h5-body3-regular hidden w-auto flex-1 border-none bg-transparent py-0 text-gray-600 placeholder-gray-400 outline-none sm:block"
              autoFocus
            />
            <div className="flex w-full items-center gap-2 sm:w-auto">
              {/* Mobile */}
              <button
                onClick={handleReplySubmit}
                disabled={!replyText.trim()}
                className="h6-body4-regular flex items-center justify-center gap-2 rounded-[35px] bg-[#C6F806] px-4 py-2 font-medium text-black transition-colors hover:bg-[#b5e506] disabled:bg-gray-300 disabled:text-gray-500 sm:hidden"
              >
                Reply
              </button>
              <button
                onClick={() => {
                  setShowReplyInput(false);
                  setReplyText('');
                }}
                className="h6-body4-regular px-2 text-gray-500 hover:text-gray-700 sm:hidden"
              >
                Cancel
              </button>
              {/* Desktop */}
              <button
                onClick={handleReplySubmit}
                disabled={!replyText.trim()}
                className="h5-body3-regular flex hidden items-center justify-center gap-2 rounded-[35px] bg-[#C6F806] px-6 py-2 font-medium text-black transition-colors hover:bg-[#b5e506] disabled:bg-gray-300 disabled:text-gray-500 sm:flex"
              >
                Reply
              </button>
              <button
                onClick={() => {
                  setShowReplyInput(false);
                  setReplyText('');
                }}
                className="h5-body3-regular hidden px-2 text-gray-500 hover:text-gray-700 sm:block"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CommentBox = (props: CommentBoxProps) => {
  return (
    <div className="font-secondary rounded-lg bg-white p-4 sm:p-6">
      {/* Mobile */}
      <h2 className="h3-body1-bold mb-4 text-gray-900 sm:hidden">Reviews</h2>
      {/* Desktop */}
      <h2 className="h2-subheading-bold mb-6 hidden text-gray-900 sm:block">
        Reviews
      </h2>

      <div className="mb-4 flex w-full flex-col items-start gap-3 rounded-2xl bg-white p-3 px-4 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.25)] sm:mb-6 sm:flex-row sm:items-center sm:p-4 sm:px-6">
        <div className="h-8 w-8 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 sm:h-10 sm:w-10">
          <Image
            src={
              commentData?.currentUserAvatar ??
              getImageUrl('marketing/blogs/dummy-avatar.png')
            }
            alt="User avatar"
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        </div>
        {/* Mobile */}
        <input
          type="text"
          placeholder="Write your review..."
          className="h6-body4-regular w-full flex-1 border-none bg-transparent py-2 text-gray-600 placeholder-gray-400 outline-none sm:hidden"
        />
        {/* Desktop */}
        <input
          type="text"
          placeholder="Write your review..."
          className="h5-body3-regular hidden w-auto flex-1 border-none bg-transparent py-0 text-gray-600 placeholder-gray-400 outline-none sm:block"
        />
        {/* Mobile */}
        <button className="h5-body3-regular font-secondary flex w-full items-center justify-center gap-2 rounded-[35px] bg-[#C6F806] px-6 py-2 font-medium text-black hover:bg-[#b5e506] sm:hidden">
          Post
        </button>
        {/* Desktop */}
        <button className="h3-body1-regular font-secondary flex w-auto items-center justify-center gap-2 rounded-[35px] bg-[#C6F806] px-9 py-2.5 font-medium text-black  hover:bg-[#b5e506] sm:flex">
          Post
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2 sm:mb-6">
        {/* Mobile */}
        <span className="h6-body4-regular font-medium text-gray-700 sm:hidden">
          Most Recent
        </span>
        {/* Desktop */}
        <span className="h5-body3-regular hidden font-medium text-gray-700 sm:block">
          Most Recent
        </span>
        <ChevronDown className="h-3 w-3 text-gray-500 sm:h-4 sm:w-4" />
      </div>

      {/* Comments List */}
      <div className="space-y-3 sm:space-y-4">
        {commentData?.comments?.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            currentUserAvatar={commentData?.currentUserAvatar}
          />
        ))}
      </div>
    </div>
  );
};

export default CommentBox;
