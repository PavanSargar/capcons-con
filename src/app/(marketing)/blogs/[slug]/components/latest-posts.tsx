import Link from 'next/link';

import { blogApi } from '@/lib/api';

import { Clock } from '@/assets/icons';

// export const dynamic = '';

interface LatestPostsProps {
  currentBlogId?: string;
}

const LatestPosts = async ({ currentBlogId }: LatestPostsProps) => {
  const { data: blogs } = await blogApi.getBlogs({ length: 20 }); // Get more blogs to have fallback options
  const topBlogs =
    blogs?.filter((blog) => blog.is_top_blog && blog._id !== currentBlogId) ||
    [];

  const featuredBlog = topBlogs[0];
  const regularBlogs = topBlogs.slice(1, 4);

  const getReadTime = (content: string) => {
    const wordCount = content.split(' ').length;
    const readTimeMinutes = Math.ceil(wordCount / 200);
    return `${readTimeMinutes} minute read`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!topBlogs.length) {
    const otherBlogs =
      blogs?.filter((blog) => blog._id !== currentBlogId).slice(0, 4) || [];

    if (!otherBlogs.length) {
      return (
        <div className="flex flex-col gap-[10px]">
          <h2 className="font-primary text-primary h2-subheading-bold px-[24px]">
            The Latest
          </h2>
          <p className="px-[24px] text-gray-500">
            No other blogs available at the moment.
          </p>
        </div>
      );
    }

    const fallbackFeatured = otherBlogs[0];
    const fallbackRegular = otherBlogs.slice(1, 4);

    return (
      <div className="flex flex-col gap-[10px] xl:gap-[8px] 2xl:gap-[10px]">
        <h2 className="font-primary text-primary h2-subheading-bold px-[24px] xl:px-[20px] 2xl:px-[24px]">
          The Latest
        </h2>
        <div className="flex flex-col gap-6 xl:gap-5 2xl:gap-6">
          {fallbackFeatured && (
            <Link href={`/blogs/${fallbackFeatured.slug}`} className="block">
              <div className="flex w-full flex-col gap-[16px] rounded-[16px] bg-[#160925] px-[24px] pt-[24px] pb-[24px] xl:gap-[14px] xl:px-[20px] xl:pt-[20px] xl:pb-[20px] 2xl:gap-[16px] 2xl:px-[24px] 2xl:pt-[24px] 2xl:pb-[24px] hover:bg-[#1a0a2b] transition-colors cursor-pointer">
                <span className="font-secondary h3-body1-medium text-white">
                  {fallbackFeatured.title}
                </span>
                <div className="flex w-full items-center justify-between">
                  <span className="font-secondary text-xs leading-[10px] font-light text-white">
                    {formatDate(fallbackFeatured.publication_date)}
                  </span>
                  <span className="flex font-secondary items-center gap-[7px] text-white text-xs leading-[10px]">
                    <Clock className="h-[18px] w-[18px] lg:h-[20px] lg:w-[20px]" />
                    {getReadTime(fallbackFeatured.content)}
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="flex flex-col gap-[16px] px-[24px] xl:gap-[14px] xl:px-[20px] 2xl:gap-[16px] 2xl:px-[24px]">
            {fallbackRegular.map((blog) => (
              <Link key={blog._id} href={`/blogs/${blog.slug}`} className="block">
                <div className="flex w-full flex-col gap-[16px] bg-[#F6F6F6] p-6 rounded-[16px] xl:gap-[14px] xl:p-5 2xl:gap-[16px] 2xl:p-6 hover:bg-[#E6E6E6] transition-colors cursor-pointer">
                  <span className="text-primary font-secondary h3-body1-medium">
                    {blog.title}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-secondary text-xs leading-[10px] font-light text-[#A5A5A5] ">
                      {formatDate(blog.publication_date)}
                    </span>
                    <span className="flex font-secondary items-center gap-[7px] text-[#A5A5A5] text-xs leading-[10px]">
                      <Clock className="h-[18px] w-[18px] lg:h-[20px] lg:w-[20px]" color="#A5A5A5" />
                      {getReadTime(blog.content)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[10px] xl:gap-[8px] 2xl:gap-[10px]">
      <h2 className="font-primary text-primary h2-subheading-bold px-[24px] xl:px-[20px] 2xl:px-[24px]">
        The Latest
      </h2>
      <div className="flex flex-col gap-6 xl:gap-5 2xl:gap-6">
        {featuredBlog && (
          <Link href={`/blogs/${featuredBlog.slug}`} className="block">
            <div className="flex w-full flex-col gap-[16px] rounded-[16px] bg-[#160925] px-[24px] pt-[24px] pb-[24px] xl:gap-[14px] xl:px-[20px] xl:pt-[20px] xl:pb-[20px] 2xl:gap-[16px] 2xl:px-[24px] 2xl:pt-[24px] 2xl:pb-[24px] hover:bg-[#1a0a2b] transition-colors cursor-pointer">
              <span className="font-secondary h3-body1-medium text-white">
                {featuredBlog.title}
              </span>
              <div className="flex w-full items-center justify-between">
                <span className="font-secondary text-[8px] leading-[10px] font-light text-white lg:text-[9px]">
                  {formatDate(featuredBlog.publication_date)}
                </span>
                <span className="flex items-center gap-[7px] text-white text-[8px] leading-[10px] lg:text-[9px]">
                  <Clock className="h-[18px] w-[18px] lg:h-[20px] lg:w-[20px]" />
                  {getReadTime(featuredBlog.content)}
                </span>
              </div>
            </div>
          </Link>
        )}

        <div className="flex flex-col gap-[16px] px-[24px] xl:gap-[14px] xl:px-[20px] 2xl:gap-[16px] 2xl:px-[24px]">
          {regularBlogs.map((blog) => (
            <Link key={blog._id} href={`/blogs/${blog.slug}`} className="block rounded-[16px]">
              <div className="flex w-full flex-col gap-[16px] rounded-[16px] bg-[#F6F6F6] p-6 xl:gap-[14px] xl:p-5 2xl:gap-[16px] 2xl:p-6 hover:bg-[#E6E6E6] transition-colors cursor-pointer">
                <span className="text-primary font-secondary h3-body1-medium">
                  {blog.title}
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-secondary text-[8px] leading-[10px] font-light text-[#A5A5A5] lg:text-[9px]">
                    {formatDate(blog.publication_date)}
                  </span>
                  <span className="flex items-center gap-[7px] text-[#A5A5A5] text-[8px] leading-[10px] lg:text-[9px]">
                    <Clock className="h-[18px] w-[18px] lg:h-[20px] lg:w-[20px]" color="#A5A5A5" />
                    {getReadTime(blog.content)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestPosts;
