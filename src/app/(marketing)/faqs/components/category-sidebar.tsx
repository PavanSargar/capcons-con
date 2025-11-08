import React from 'react';

import { FaqCategory } from '@/lib/api/types';

import CategoryCard from './category-card';

interface CategorySidebarProps {
  onSelect: (slug: string) => void;
  selectedCategory: string;
  categories: FaqCategory[];
  isDisabled: boolean;
}

const CategorySidebar = ({
  selectedCategory,
  onSelect,
  categories,
  isDisabled
}: CategorySidebarProps) => {
  return (
    <div className="sticky top-0 flex max-h-screen w-[390px] flex-col gap-[14px] overflow-y-auto hide-scrollbar">
      {categories?.map((category) => (
        <CategoryCard
          key={category?.slug}
          title={category?.category}
          description={category?.description}
          isActive={selectedCategory === category?.slug}
          slug={category?.slug}
          onSelect={onSelect}
          isDisabled={isDisabled}
        />
      ))}
    </div>
  );
};

export default CategorySidebar;
