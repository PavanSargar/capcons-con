'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';

import SearchInput from '@/components/custom/custom-search-input';
import { Badge } from '@/components/ui/badge';

import { blogApi } from '@/lib/api/handlers/marketing/blogs';
import { BlogCategory } from '@/lib/api/types';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { cn } from '@/lib/utils';

type FilterOption = {
  label: string;
  value: string;
};

interface BlogFiltersProps {
  onSelectCategory: (category: string) => void;
  onSearch: (searchQuery: string) => void;
}

const BlogFilters = (props: BlogFiltersProps) => {
  const { onSelectCategory, onSearch } = props;
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [isFilterSelected, setIsFilterSelected] = useState(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await blogApi.getBlogCategories({
        page: 1,
        limit: 10,
        circleId: process.env.NEXT_PUBLIC_CIRCLE_ID,
      });

      const sortedCategories = response.data
        .sort((a, b) => b.occurences - a.occurences)
        .slice(0, 4);

      setCategories(sortedCategories);
    } catch (error) {
      console.error('Failed to fetch blog categories:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const filterOptions: FilterOption[] = useMemo(() => {
    const baseOptions: FilterOption[] = [{ label: 'All', value: 'all' }];

    const categoryOptions = categories.map((category) => ({
      label: category.category,
      value: category.category.toLowerCase().replace(/\s+/g, '-'),
    }));

    return [...baseOptions, ...categoryOptions];
  }, [categories]);

  const handleSelectCategory = useCallback((filter: FilterOption) => {
    setSelectedFilter(filter.value);
    onSelectCategory?.(filter.value);
  }, [onSelectCategory]);

  // Use debounced search query to trigger search
  useEffect(() => {
    onSearch?.(debouncedSearchQuery);
  }, [debouncedSearchQuery, onSearch]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = e.target.value;
    setSearchQuery(searchQuery);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch?.(searchQuery);
    }
  }, [searchQuery, onSearch]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-fit items-center justify-between gap-3 lg:gap-2 xl:gap-2 2xl:gap-4">
        <SearchInput
          onKeyDown={handleKeyDown}
          value={searchQuery}
          onChange={handleInputChange}
          placeholder="Search blogs..."
          containerClassName="max-w-[600px] h-[28px] lg:h-[36px] 2xl:h-[56px] lg:max-w-[550px] xl:max-w-[600px] lg:rounded-[60px] rounded-[14px] 2xl:max-w-[750px] flex-1 "
          inputClassName="text-[14px] ps-8! lg:ps-10! lg:text-[15px] 3xl:text-[20px] h-[28px] lg:[36px] 2xl:h-[56px] rounded-[16px] lg:rounded-[60px]"
        />

        <div className="hidden flex-nowrap items-center gap-3 lg:flex lg:gap-2 xl:gap-2 2xl:gap-4">
          {loading ? (
            <>
              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-8 w-20 animate-pulse rounded-full bg-gray-200"
                />
              ))}
            </>
          ) : (
            filterOptions.map((option) => (
              <Badge
                key={option.value}
                variant={
                  selectedFilter === option.value
                    ? 'filter-filled'
                    : 'filter-outline'
                }
                onClick={() => handleSelectCategory(option)}
                className={cn(
                  'cursor-pointer font-normal',
                  selectedFilter === option.value
                    ? 'font-normal!'
                    : 'text-[#400E4D]!'
                )}
              >
                {option.label}
              </Badge>
            ))
          )}
        </div>

        {/* mobile filters */}
        <div className="flex lg:hidden">
          <div className="flex items-center lg:hidden">
            <Badge
              className="h7-extra-small-regular h-[32px] w-[74px] rounded-[16px] px-[22px] py-[6px] text-[#400E4D]"
              variant={isFilterSelected ? 'filter-filled' : 'filter-outline'}
              onClick={() => setIsFilterSelected(!isFilterSelected)}
            >
              Filter
            </Badge>
          </div>
        </div>
      </div>
      <div
        className={cn(
          'flex items-center gap-2 overflow-hidden transition-all duration-300 ease-in-out lg:hidden',
          isFilterSelected
            ? 'max-h-20 translate-y-0 transform opacity-100'
            : 'max-h-0 -translate-y-2 transform opacity-0'
        )}
      >
        {filterOptions.map((option) => (
          <Badge
            key={option.value}
            variant={
              selectedFilter === option.value
                ? 'filter-filled'
                : 'filter-outline'
            }
            onClick={() => handleSelectCategory(option)}
            className={cn(
              'cursor-pointer font-normal transition-all duration-200',
              selectedFilter === option.value
                ? 'font-normal!'
                : 'text-[#400E4D]!'
            )}
          >
            {option.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default BlogFilters;
