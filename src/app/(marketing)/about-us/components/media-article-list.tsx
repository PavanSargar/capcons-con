'use client';

import React, { useEffect, useState } from 'react';

import { blogApi } from '@/lib/api/handlers/marketing/blogs';
import { Blog } from '@/lib/api/types';

import MediaAritcleCard from './media-article-card';

const MediaArticleList = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await blogApi.getBlogs({ page: 1, length: 3 });
        setBlogs(response.data || []);
        setIsLoading(false);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      }
    };

    fetchBlogs();
  }, []);

  if (blogs.length === 0 || isLoading) {
    return null;
  }

  return (
    <>
      <div className="flex flex-col gap-4 lg:hidden">
        {blogs.slice(0, 3).map((blog) => (
          <MediaAritcleCard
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
            key={blog._id}
            title={blog.title}
            image={blog.banner_image}
            slug={blog.slug}
            className="w-full! overflow-visible!"
          />
        ))}
      </div>
    </>
  );
};

export default MediaArticleList;
