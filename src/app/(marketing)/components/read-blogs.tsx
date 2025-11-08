'use client';

import React, { useEffect, useState } from 'react';

import { blogApi } from '@/lib/api/handlers/marketing/blogs';
import { Blog } from '@/lib/api/types';

import MediaAritcleCard from '../about-us/components/media-article-card';

interface ReadBlogsProps {
  onlyShowTitle?: boolean;
}

const ReadBlogs = ({ onlyShowTitle }: ReadBlogsProps) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await blogApi.getBlogs({ page: 1, length: 3 });
        setBlogs(response.data || []);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className='flex flex-col gap-[68px]'>
        <div className="flex flex-col gap-3">
          <p className="h4-body2-medium font-secondary text-primary-blue-gem text-center leading-normal">
            Read Blogs
          </p>
          <h2 className="h0-marketing-heading-bold hidden lg:block font-primary text-center leading-normal text-[#2E134D]">
            Related Blogs
          </h2>
          <h2 className="font-primary text-center block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
            Related Blogs
          </h2>
        </div>
        <div className="text-center text-gray-500">
          <p>Loading blogs...</p>
        </div>
      </div>
    );
  }

  if (error || blogs.length === 0) {
    return (
      <div className='flex flex-col gap-[68px]'>
        <div className="flex flex-col gap-3">
          <p className="h4-body2-medium font-secondary text-primary-blue-gem text-center leading-normal">
            Read Blogs
          </p>
          <h2 className="h0-marketing-heading-bold hidden lg:block font-primary text-center leading-normal text-[#2E134D]">
            Related Blogs
          </h2>
          <h2 className="font-primary text-center block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
            Related Blogs
          </h2>
        </div>
        <div className="text-center text-gray-500">
          <p>{error ? 'Unable to load blogs at this time.' : 'No blogs available at this time.'}</p>
        </div>
      </div>
    );
  }
  return (
    <div className='flex flex-col gap-[68px]'>
      <div className="flex flex-col gap-3">
        <p className="h4-body2-medium font-secondary text-primary-blue-gem text-center leading-normal">
          Read Blogs
        </p>
        <h2 className="h0-marketing-heading-bold hidden lg:block font-primary text-center leading-normal text-[#2E134D]">
          Related Blogs
        </h2>
        <h2 className="font-primary text-center block text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
          Related Blogs
        </h2>
      </div>
      <>
        <div className="flex flex-col gap-4 lg:hidden">
          {blogs.slice(0, 3).map((blog) => (
            <MediaAritcleCard
              onlyShowTitle={onlyShowTitle}
              key={blog._id}
              title={blog.title}
              image={blog.banner_image}
              slug={blog.slug}
            />
          ))}
        </div>

        <div className="hidden flex-row items-center justify-center gap-4 lg:flex">
          {blogs.slice(0, 3).map((blog) => (
            <MediaAritcleCard
              onlyShowTitle={onlyShowTitle}
              key={blog._id}
              title={blog.title}
              image={blog.banner_image}
              slug={blog.slug}
            />
          ))}
        </div>
      </>
    </div>
  );
};

export default ReadBlogs;
