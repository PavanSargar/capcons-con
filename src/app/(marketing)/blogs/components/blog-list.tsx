'use client';

import React, { useCallback, useEffect, useState } from 'react';

import CtaBannerHero from '@/components/cta-banner-hero';
import CtaBanner from '@/components/cta-banner-sidebar';
import { CustomButton } from '@/components/custom/custom-button';
import FadeInOnScroll from '@/components/fade-in-on-scroll';
import LoadingSpinner from '@/components/loading-spinner';

import { blogApi } from '@/lib/api/handlers/marketing/blogs';
import { Blog } from '@/lib/api/types';
import { getBlogDescription } from '@/lib/helpers';
import { formatDate, getBlogListJsonLd } from '@/lib/utils';

import BlogCard from './blog-card';
import BlogFilters from './blog-filters';
import FeaturedBlogs from './featured-blogs';
import Insights from './insights';

const BlogList = () => {
  const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
  const [otherBlogs, setOtherBlogs] = useState<Blog[]>([]);
  const [archiveBlogs, setArchiveBlogs] = useState<Blog[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [category, setSelectedCategory] = useState<string>('all');
  const [structuredData, setStructuredData] = useState<any>(null);
  const [isFilterSelected, setIsFilterSelected] = useState(false);

  const [totalBlogsCount, setTotalBlogsCount] = useState(0);
  const [totalArchivedBlogsCount, setTotalArchivedBlogsCount] = useState(0);

  // Store all blogs for filtering
  const [allFetchedBlogs, setAllFetchedBlogs] = useState<Blog[]>([]);
  const [allFetchedArchivedBlogs, setAllFetchedArchivedBlogs] = useState<
    Blog[]
  >([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Memoize the applyFiltering function to prevent unnecessary re-renders
  const applyFiltering = useCallback(
    (
      blogs: Blog[],
      archivedBlogs: Blog[],
      selectedCategory: string,
      currentSearchQuery: string
    ) => {
      let filteredBlogs = blogs;
      let filteredArchivedBlogs = archivedBlogs;

      // Apply search filter first if search query exists
      if (currentSearchQuery && currentSearchQuery.trim() !== '') {
        const searchLower = currentSearchQuery.toLowerCase().trim();

        filteredBlogs = filteredBlogs.filter(
          (blog) =>
            blog.title?.toLowerCase().includes(searchLower) ||
            blog.content?.toLowerCase().includes(searchLower) ||
            blog.seo?.description?.toLowerCase().includes(searchLower) ||
            blog.author_name?.toLowerCase().includes(searchLower) ||
            blog.categories?.some((cat) =>
              cat.toLowerCase().includes(searchLower)
            )
        );

        filteredArchivedBlogs = filteredArchivedBlogs.filter(
          (blog) =>
            blog.title?.toLowerCase().includes(searchLower) ||
            blog.content?.toLowerCase().includes(searchLower) ||
            blog.seo?.description?.toLowerCase().includes(searchLower) ||
            blog.author_name?.toLowerCase().includes(searchLower) ||
            blog.categories?.some((cat) =>
              cat.toLowerCase().includes(searchLower)
            )
        );
      }

      if (selectedCategory !== 'all') {
        const actualCategory = selectedCategory.replace(/-/g, ' ');

        filteredBlogs = filteredBlogs.filter(
          (blog) =>
            blog.categories &&
            blog.categories.length > 0 &&
            blog.categories.some(
              (cat) =>
                cat.toLowerCase().replace(/\s+/g, '-') === selectedCategory ||
                cat.toLowerCase() === actualCategory.toLowerCase()
            )
        );

        filteredArchivedBlogs = filteredArchivedBlogs.filter(
          (blog) =>
            blog.categories &&
            blog.categories.length > 0 &&
            blog.categories.some(
              (cat) =>
                cat.toLowerCase().replace(/\s+/g, '-') === selectedCategory ||
                cat.toLowerCase() === actualCategory.toLowerCase()
            )
        );
      }

      const featured = filteredBlogs
        .filter((blog) => blog.is_featured)
        .slice(0, 5);
      const others = filteredBlogs.filter((blog) => !blog.is_featured);
      const archives = filteredArchivedBlogs.filter(
        (blog) => !blog.is_featured && !blog.is_top_blog
      );

      setFeaturedBlogs(featured);
      setOtherBlogs(others);
      setArchiveBlogs(archives);
    },
    []
  );

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [blogsResponse, archivedBlogsResponse] = await Promise.all([
          blogApi.getBlogs({ page: 1, length: 10 }),
          blogApi.getArchivedBlogs({ page: 1, length: 6 }),
        ]);

        const allBlogs = blogsResponse.data;
        const allArchivedBlogs = archivedBlogsResponse.data;

        const totalBlogsCount = blogsResponse.count || 0;
        const totalArchivedBlogsCount = archivedBlogsResponse.count || 0;

        // Apply initial filtering (show all)
        const featured = allBlogs
          .filter((blog) => blog.is_featured)
          .slice(0, 5);
        const others = allBlogs.filter((blog) => !blog.is_featured);
        const archives = allArchivedBlogs.filter(
          (blog) => !blog.is_featured && !blog.is_top_blog
        );

        setFeaturedBlogs(featured);
        setOtherBlogs(others);
        setArchiveBlogs(archives);
        setTotalBlogsCount(totalBlogsCount);
        setTotalArchivedBlogsCount(totalArchivedBlogsCount);
        setAllFetchedBlogs(allBlogs);
        setAllFetchedArchivedBlogs(allArchivedBlogs);
        setStructuredData(getBlogListJsonLd(allBlogs));
      } catch (error) {
        console.error('Error fetching initial blogs:', error);
        setFeaturedBlogs([]);
        setOtherBlogs([]);
        setArchiveBlogs([]);
        setTotalBlogsCount(0);
        setTotalArchivedBlogsCount(0);
        setAllFetchedBlogs([]);
        setAllFetchedArchivedBlogs([]);
        setStructuredData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    if (allFetchedBlogs.length > 0 || allFetchedArchivedBlogs.length > 0) {
      applyFiltering(
        allFetchedBlogs,
        allFetchedArchivedBlogs,
        category,
        searchQuery
      );
    }
  }, [
    category,
    searchQuery,
    allFetchedBlogs,
    allFetchedArchivedBlogs,
    applyFiltering,
  ]);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    try {
      const remainingBlogs = totalBlogsCount - allFetchedBlogs.length;
      const remainingArchivedBlogs =
        totalArchivedBlogsCount - allFetchedArchivedBlogs.length;

      const fetchPromises = [];

      // Fetch remaining regular blogs if any
      if (remainingBlogs > 0) {
        fetchPromises.push(
          blogApi.getBlogs({
            page: 1,
            length: totalBlogsCount,
          })
        );
      } else {
        fetchPromises.push(
          Promise.resolve({ data: allFetchedBlogs, count: totalBlogsCount })
        );
      }

      // Fetch remaining archived blogs if any
      if (remainingArchivedBlogs > 0) {
        fetchPromises.push(
          blogApi.getArchivedBlogs({
            page: 1,
            length: totalArchivedBlogsCount,
          })
        );
      } else {
        fetchPromises.push(
          Promise.resolve({
            data: allFetchedArchivedBlogs,
            count: totalArchivedBlogsCount,
          })
        );
      }

      const [blogsResponse, archivedBlogsResponse] =
        await Promise.all(fetchPromises);

      const allBlogs = blogsResponse.data || [];
      const allArchivedBlogs = archivedBlogsResponse.data || [];

      setAllFetchedBlogs(allBlogs);
      setAllFetchedArchivedBlogs(allArchivedBlogs);

      applyFiltering(allBlogs, allArchivedBlogs, category, searchQuery);

      setHasMore(false);
    } catch (error) {
      console.error('Error loading more blogs:', error);
    } finally {
      setLoadingMore(false);
    }
  }, [
    loadingMore,
    hasMore,
    totalBlogsCount,
    totalArchivedBlogsCount,
    allFetchedBlogs,
    allFetchedArchivedBlogs,
    category,
    searchQuery,
    applyFiltering,
  ]);

  const handleSelectCategory = useCallback((selectedCategory: string) => {
    setSelectedCategory(selectedCategory);
  }, []);

  const handleSearch = useCallback((newSearchQuery: string) => {
    setSearchQuery(newSearchQuery);
    setIsSearching(newSearchQuery.trim() !== '');
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
      {/* mobile only */}
      <div className="lg:hidden">
        <FadeInOnScroll delay={0}>
          <Insights />
        </FadeInOnScroll>
      </div>
      <div className="px-[16px] py-[20px] md:py-[40px] lg:px-[28px] xl:px-[80px] 2xl:px-[100px]">
        <div className="py-8 xl:mx-auto xl:py-6 2xl:py-8">
          <div className="mb-20 xl:mb-16 2xl:mb-20">
            <FadeInOnScroll delay={0}>
              <FeaturedBlogs blog={featuredBlogs[0] || otherBlogs[0]} />
            </FadeInOnScroll>
          </div>
          <div className="mb-10 xl:mb-8 2xl:mb-10">
            <FadeInOnScroll delay={200}>
              <BlogFilters
                onSelectCategory={handleSelectCategory}
                onSearch={handleSearch}
              />
            </FadeInOnScroll>
            {isSearching && (
              <div className="font-secondary text-md mt-4 text-left text-gray-600"></div>
            )}
          </div>

          {isSearching ? (
            /* Search Results Section */
            <FadeInOnScroll delay={0}>
              <div className="mb-[100px] xl:mb-[80px] 2xl:mb-[100px]">
                {/* Mobile */}
                <h3 className="font-primary text-primary h2-subheading-bold my-[32px] text-center lg:hidden">
                  Search Results
                </h3>
                {/* Desktop */}
                <h3 className="font-primary text-primary h0-marketing-heading-bold my-[52px] hidden text-left lg:block xl:my-[40px] 2xl:my-[52px]">
                  Search Results
                </h3>
                <div className="grid grid-cols-1 gap-[60px] md:grid-cols-1 lg:grid-cols-2 xl:gap-[45px] 2xl:gap-[60px]">
                  {[...featuredBlogs, ...otherBlogs, ...archiveBlogs].length >
                  0 ? (
                    [...featuredBlogs, ...otherBlogs, ...archiveBlogs].map(
                      (blog) => (
                        <BlogCard
                          key={blog?._id}
                          title={blog?.title}
                          description={getBlogDescription(blog)}
                          image={blog?.banner_image}
                          slug={blog?.slug}
                          time={formatDate(blog?.publication_date)}
                          type="article"
                          author={blog?.author_name}
                          categories={blog?.categories}
                        />
                      )
                    )
                  ) : (
                    <p className="col-span-full text-center text-gray-500">
                      No articles found for "{searchQuery}"
                    </p>
                  )}
                </div>
              </div>
            </FadeInOnScroll>
          ) : (
            <>
              {/* Featured Blogs Section */}
              <FadeInOnScroll delay={0}>
                <div className="">
                  {/* Mobile */}
                  <h3 className="font-primary text-primary h2-subheading-bold my-[32px] text-center lg:hidden">
                    Featured Blogs
                  </h3>
                  {/* Desktop */}
                  <h3 className="font-primary text-primary h0-marketing-heading-bold my-[52px] hidden text-left lg:block xl:my-[40px] 2xl:my-[52px]">
                    Featured Blogs
                  </h3>

                  <div className="mb-6 flex flex-wrap items-center gap-6 lg:mb-[45px] lg:flex-nowrap lg:gap-[45px] 2xl:mb-[60px] 2xl:gap-[60px]">
                    {featuredBlogs.slice(0, 3).map((blog) => (
                      <BlogCard
                        key={blog._id}
                        title={blog.title}
                        description={getBlogDescription(blog)}
                        image={blog?.banner_image}
                        slug={blog.slug}
                        time={formatDate(blog.publication_date)}
                        author={blog.author_name}
                        categories={blog?.categories}
                        type="blog"
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-6 lg:flex-nowrap lg:gap-[45px] 2xl:gap-[60px]">
                    {featuredBlogs?.slice(3, 5)?.length > 0 ? (
                      featuredBlogs
                        ?.slice(3, 5)
                        ?.map((blog) => (
                          <BlogCard
                            key={blog._id}
                            title={blog.title}
                            description={getBlogDescription(blog)}
                            image={blog?.banner_image}
                            slug={blog.slug}
                            time={formatDate(blog.publication_date)}
                            author={blog.author_name}
                            categories={blog?.categories}
                          />
                        ))
                    ) : (
                      <div></div>
                    )}
                    <div className="hidden lg:block">
                      <CtaBanner />
                    </div>
                  </div>
                </div>
              </FadeInOnScroll>

              <FadeInOnScroll delay={200}>
                <div className="mt-[80px] xl:mt-[60px] 2xl:mt-[80px]">
                  {/* Mobile */}
                  <h3 className="font-primary text-primary h2-subheading-bold my-[32px] text-center lg:hidden">
                    Latest Articles
                  </h3>
                  {/* Desktop */}
                  <h3 className="font-primary text-primary h0-marketing-heading-bold my-[52px] hidden text-left lg:block xl:my-[40px] 2xl:my-[52px]">
                    Latest Articles
                  </h3>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 xl:gap-6 xl:gap-x-20 2xl:gap-6">
                    {otherBlogs?.length > 0 ? (
                      otherBlogs
                        ?.slice(0, 4)
                        .map((blog) => (
                          <BlogCard
                            key={blog?._id}
                            title={blog?.title}
                            description={getBlogDescription(blog)}
                            image={blog?.banner_image}
                            slug={blog?.slug}
                            time={formatDate(blog?.publication_date)}
                            type="article"
                            author={blog?.author_name}
                            categories={blog?.categories}
                          />
                        ))
                    ) : (
                      <p className="col-span-full text-center text-gray-500">
                        No latest articles available
                      </p>
                    )}
                  </div>
                </div>
              </FadeInOnScroll>

              {/* Archives Section */}
              <FadeInOnScroll delay={400}>
                <div className="mt-[80px] xl:mt-[60px] 2xl:mt-[80px] mb-[100px] xl:mb-[80px] 2xl:mb-[100px]">
                  {/* Mobile */}
                  <h3 className="font-primary text-primary h2-subheading-bold my-[32px] text-center lg:hidden">
                    All Articles
                  </h3>
                  {/* Desktop */}
                  <h3 className="font-primary text-primary h0-marketing-heading-bold my-[52px] hidden text-left lg:block xl:my-[40px] 2xl:my-[52px]">
                    All Articles
                  </h3>
                  <div className="grid grid-cols-1 gap-[60px] md:grid-cols-2 lg:grid-cols-3 xl:gap-[45px] 2xl:gap-[60px]">
                    {archiveBlogs.length > 0 ? (
                      archiveBlogs.map((blog) => (
                        <BlogCard
                          key={blog?._id}
                          title={blog?.title}
                          description={getBlogDescription(blog)}
                          image={blog?.banner_image}
                          slug={blog?.slug}
                          time={formatDate(blog?.publication_date)}
                          type="archive"
                          author={blog?.author_name}
                          categories={blog?.categories}
                        />
                      ))
                    ) : (
                      <p className="col-span-full text-center text-gray-500">
                        No archived blogs available
                      </p>
                    )}
                  </div>
                </div>
              </FadeInOnScroll>
            </>
          )}

          {hasMore && !isSearching && (
            <FadeInOnScroll delay={500}>
              <div className="mb-[50px] flex items-center justify-center xl:mb-[40px] 2xl:mb-[50px]">
                <CustomButton
                  variant="secondary"
                  className="font-secondary h-[31px] w-fit rounded-[24px] px-[24px] py-[10px] text-[14px] font-semibold lg:h-[40px] lg:rounded-[40px] lg:px-[24px] lg:py-[12px] lg:text-[18px]"
                  onClick={loadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? 'Loading...' : 'View More'}
                </CustomButton>
              </div>
            </FadeInOnScroll>
          )}

          <FadeInOnScroll delay={600}>
            <CtaBannerHero />
          </FadeInOnScroll>
        </div>
      </div>
    </>
  );
};

export default BlogList;
