'use client';

import React, { useCallback, useEffect, useState } from 'react';

import CustomSelect from '@/components/custom/custom-select';

import { faqApi } from '@/lib/api/handlers/marketing/faqs';
import { Faq, FaqCategory } from '@/lib/api/types';

import CategoryCard from './category-card';
import CategorySidebar from './category-sidebar';
import QAContent from './qa-content';

type Props = {
  searchQuery?: string;
};

const FaqList = (props: Props) => {
  const { searchQuery } = props;
  const [selectedCategory, setSelectedCategory] =
    useState<string>('general-questions');
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [categories, setCategories] = useState<FaqCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentSearchQuery, setCurrentSearchQuery] = useState('');

  const fetchCategories = async () => {
    try {
      const response = await faqApi.getFaqCategories();
      setCategories(response.categories.sort((a, b) => a.order - b.order));
      if (response.categories.length > 0) {
        const firstCategory = response.categories.sort(
          (a, b) => a.order - b.order
        )[0];
        setSelectedCategory(firstCategory.slug);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchFaqs = useCallback(async () => {
    setLoading(true);
    try {
      let response;

      if (currentSearchQuery?.trim()) {
        response = await faqApi.getFaqs({
          search: currentSearchQuery.trim(),
        });
      } else {
        response = await faqApi.getFaqsByCategory({
          category: selectedCategory,
        });
      }

      setFaqs(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }
  }, [selectedCategory, currentSearchQuery]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory || currentSearchQuery) {
      fetchFaqs();
    }
  }, [fetchFaqs, selectedCategory, currentSearchQuery]);

  useEffect(() => {
    const newSearchQuery = searchQuery;

    if (newSearchQuery !== currentSearchQuery) {
      setCurrentSearchQuery(newSearchQuery || '');
      setIsTransitioning(true);
    }
  }, [searchQuery, currentSearchQuery]);

  const handleCategoryChange = (category: string) => {
    if (category === selectedCategory) return;

    // Clear search when selecting a category
    setCurrentSearchQuery('');
    setIsTransitioning(true);

    setTimeout(() => {
      setSelectedCategory(category);
    }, 150);
  };

  return (
    <div className="items-start gap-3 px-[16px] py-[20px] min-[1920px]:px-0 md:py-[50px] lg:flex lg:px-[20px] xl:px-[50px] 2xl:px-[100px]">
      <aside className="hidden w-[390px] lg:block">
        <CategorySidebar
          selectedCategory={
            searchQuery?.length && searchQuery?.length > 0
              ? ''
              : selectedCategory
          }
          onSelect={handleCategoryChange}
          categories={categories}
          isDisabled={!!searchQuery?.length}
        />
      </aside>

      <div className="mb-4 block lg:hidden">
        {!searchQuery?.length ? (
          <div className="py-[36px]">
            <CustomSelect
              placeholder="Select a category"
              options={categories.map((category) => ({
                label: category.category,
                value: category.slug,
              }))}
              onSelect={handleCategoryChange}
            />
          </div>
        ) : (
          <></>
        )}

        {!searchQuery?.length ? (
          <>
            {categories.find((cat) => cat.slug === selectedCategory) && (
              <CategoryCard
                title={
                  categories.find((cat) => cat.slug === selectedCategory)
                    ?.category || ''
                }
                description={
                  categories.find((cat) => cat.slug === selectedCategory)
                    ?.description || ''
                }
                slug={selectedCategory}
                onSelect={handleCategoryChange}
                isActive
              />
            )}
          </>
        ) : (
          <></>
        )}
      </div>
      <div className="flex-1">
        <div
          className={`transition-opacity duration-300 ease-in-out ${
            isTransitioning || loading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {searchQuery?.length && !faqs?.length ? (
            <div className="flex h-full items-center justify-center">
              <h2 className="font-secondary h3-heading-medium text-primary-blue-gem text-center text-[16px] leading-[28px] lg:text-[20px] lg:leading-[24px] 2xl:text-2xl 2xl:leading-normal">
                No results found for "{currentSearchQuery}"
              </h2>
            </div>
          ) : (
            <QAContent
              key={currentSearchQuery || selectedCategory}
              faqs={faqs}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default FaqList;
