'use client';
import React, { useState } from 'react';

import { Badge } from '@/components/ui/badge';

interface CategoriesProps {
  categoryList: string[];
  variant?: 'primary' | 'blog-card';
  maxDisplayed?: number;
}

const Categories = ({ 
  categoryList, 
  variant = 'primary',
  maxDisplayed = 2 
}: CategoriesProps) => {
  const [showTooltip, setShowTooltip] = useState(false);
  
  const displayedCategories = categoryList?.slice(0, maxDisplayed) || [];
  const remainingCategories = categoryList?.slice(maxDisplayed) || [];
  const hasMoreCategories = remainingCategories.length > 0;

  // Variant-specific styling
  const getVariantStyles = () => {
    switch (variant) {
      case 'blog-card':
        return {
          badge: "mb-1 lg:mb-3 xl:mb-2 2xl:mb-3 h7-extra-small-regular lg:h7-extra-small-regular font-secondary px-[16px] py-[6px] lg:px-[24px] lg:py-[8px] xl:px-[20px] xl:py-[6px] 2xl:px-[24px] 2xl:py-[8px]",
          badgeVariant: "blog" as const
        };
      case 'primary':
      default:
        return {
          badge: "text-primary w-fit rounded-[20px] bg-white px-[16px] py-[6px] h7-extra-small-regular lg:px-[24px] lg:py-[10px] xl:px-[20px] xl:py-[8px] 2xl:px-[24px] 2xl:py-[10px] lg:h5-body3-regular",
          badgeVariant: undefined
        };
    }
  };

  const { badge: badgeStyles, badgeVariant } = getVariantStyles();

  return (
    <div className="flex gap-2 xl:gap-1.5 2xl:gap-2">
      {displayedCategories.length > 0 && (
        <>
          {displayedCategories.map((category) => (
            <Badge
              key={category}
              className={badgeStyles}
              variant={badgeVariant}
            >
              {category}
            </Badge>
          ))}
          
          {hasMoreCategories && (
            <div className="relative">
              <Badge
                className={`${badgeStyles} cursor-pointer`}
                variant={badgeVariant}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                +{remainingCategories.length}
              </Badge>
              
              {showTooltip && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-md shadow-lg whitespace-nowrap z-10 before:content-[''] before:absolute before:top-full before:left-1/2 before:transform before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-gray-900">
                  {remainingCategories.join(', ')}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Categories;
