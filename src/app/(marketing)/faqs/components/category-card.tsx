import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';

interface CategoryCardProps {
  title: string;
  description: string;
  isActive?: boolean;
  slug: string;
  onSelect: (slug: string) => void;
  isDisabled?: boolean;
}

const CategoryCard = ({
  title,
  description,
  isActive = false,
  slug,
  onSelect,
  isDisabled = false,
}: CategoryCardProps) => {
  return (
    <div
      onClick={() => onSelect(slug)}
      className={cn(
        'flex  h-fit lg:h-fit w-full max-w-[390px] cursor-pointer flex-col gap-4 lg:gap-[33px] rounded-[16px] border border-[#3E3E3E] bg-white px-[28px] py-[24px] transition-all duration-300 ease-in-out hover:shadow-lg',
        isActive && 'bg-primary-plum border-primary-plum',
        isDisabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      <div className="flex items-center justify-between">
        <h3
          className={cn(
            'font-primary text-[18px] leading-[20px] lg:text-[24px] lg:leading-[32px] font-semibold text-[#2E134D] transition-colors duration-300 ease-in-out',
            isActive && 'text-[#F5F5F5]'
          )}
        >
          {title}
        </h3>
        <ArrowRight
          className={cn(
            'h-7 w-7 text-[#2E134D] transition-colors duration-300 ease-in-out lg:block hidden',
            isActive && 'text-[#F5F5F5]'
          )}
        />
      </div>
      <span
        className={cn(
          'font-secondary text-[14px] leading-[20px] lg:text-[18px] lg:leading-[24px] text-[#646468] transition-colors duration-300 ease-in-out',
          isActive && 'text-[#F5F5F5]'
        )}
      >
        {description}
      </span>
    </div>
  );
};

export default CategoryCard;
