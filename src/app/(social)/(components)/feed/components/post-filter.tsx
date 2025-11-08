import { memo, useState } from 'react';

import { useTheme } from 'next-themes';
import Image from 'next/image';

import { Check, DollarSign, Globe, Smile } from 'lucide-react';

import { CustomButton } from '@/components/custom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { cn, getImageUrl } from '@/lib';

const filterOptions = [
  {
    label: 'For You',
    value: 'for-you',
    icon: null,
  },
  {
    label: 'Following',
    value: 'following',
    icon: null,
    count: 3,
  },
  {
    label: 'Happy Vibe',
    value: 'happy-vibe',
    icon: <Smile />,
  },
  {
    label: 'Connect Hub',
    value: 'connect-hub',
    icon: <Globe />,
  },

  {
    label: 'Wealth',
    value: 'wealth',
    icon: <DollarSign />,
  },
];

const filterDropdownOptions = [
  {
    label: 'By Views',
    value: 'by-views',
  },

  {
    label: 'Trending',
    value: 'trending',
  },
  {
    label: 'Last 7 days',
    value: 'last-7-days',
  },
  {
    label: 'Name of Circles',
    value: 'name-of-circles',
  },
];

export type FilterOption = (typeof filterOptions)[number];

interface PostFilterProps {
  isActive: boolean;
  onFilterClick: (filter: FilterOption) => void;
}

const PostFilter = ({ isActive = false, onFilterClick }: PostFilterProps) => {
  const [activeFilter, setActiveFilter] = useState(filterOptions[0]);
  const [activeDropdownFilter, setActiveDropdownFilter] = useState(
    filterDropdownOptions[0]
  );
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleFilterClick = (filter: FilterOption) => {
    setActiveFilter(filter);
    onFilterClick?.(filter);
  };
  return (
    <div
      className={cn(
        'flex w-full items-start justify-between gap-5 rounded-t-[1rem] border bg-white p-2 lg:p-4',
        isDark && 'bg-[#302E32]'
      )}
    >
      <div className="font-secondary scrollbar-hide flex w-full items-center gap-2 overflow-x-scroll">
        {filterOptions.map((option) => (
          <CustomButton
            onClick={() => handleFilterClick(option)}
            key={option.value}
            variant="outlined"
            className={cn(
              'text-social-light-text-1 h-[28px] lg:h-[32px] 2xl:h-[36px] rounded-[8px] border border-[#E4E4E4]  px-2 lg:px-4 py-2 text-xs font-normal lg:text-sm 2xl:text-base',
              activeFilter.value === option.value &&
                'border-social-primary-2-blue text-social-primary-2-blue border',
              option?.count && 'flex items-center gap-2',
              isDark &&
                'text-social-dark-text-1 border-[#3E3E3E] bg-transparent hover:bg-transparent',
              isDark &&
                activeFilter.value === option.value &&
                'text-social-secondary-lime border-social-secondary-lime'
            )}
          >
            {option.icon}
            {option.label}
            {option.count && (
              <span
                className={cn(
                  'bg-social-primary-2-blue text-secondary-lime flex aspect-[1/1] h-5 w-5 items-center justify-center rounded-full text-xs',
                  isDark && 'bg-social-secondary-lime text-[#483060]'
                )}
              >
                {option.count}
              </span>
            )}
          </CustomButton>
        ))}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger className="shadow-none focus:outline-none" asChild>
          <CustomButton
            variant={isDark ? 'secondary' : 'outlined'}
            className={cn(
              'font-secondary text-light-text-1 flex lg:h-[32px] h-[28px] 2xl:h-[36px] w-[99px] items-center  gap-1 lg:gap-2 rounded-[8px] border border-[#E4E4E4] px-4 py-2 text-sm lg:text-base',
              isDark &&
                'text-social-dark-text-1 border-[#3E3E3E] bg-transparent hover:bg-transparent'
            )}
          >
            <Image
              src={getImageUrl('social/feed/filter-list.svg')}
              alt="filter list"
              width={24}
              height={24}
              className={cn(
                'h-[18px] w-[18px] lg:h-[24px] lg:w-[24px]',
                isDark && 'brightness-[0] invert-[1]'
              )}
            />
            Filter
          </CustomButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={cn(
            'mt-2 flex w-52 flex-col gap-2 border border-[#E4E4E4] bg-white shadow-lg',
            isDark && 'text-social-dark-text-1 border-[#3E3E3E] bg-[#302E32]'
          )}
        >
          {filterDropdownOptions.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setActiveDropdownFilter(option)}
              className={cn(
                'font-secondary text-social-light-text-1 flex w-full cursor-pointer items-center justify-between rounded-[20px] px-3 py-2 text-sm font-medium hover:bg-gray-50 focus:bg-gray-50',
                isDark &&
                  'text-social-dark-text-1 hover:text-social-dark-text-1 focus:text-social-dark-text-1 hover:bg-[#403F41] focus:bg-[#403F41]',
                activeDropdownFilter.value === option.value &&
                  'text-social-light-text-1 bg-[#F9F6FE] font-bold',
                isDark &&
                  activeDropdownFilter.value === option.value &&
                  'hover:bg-[#f9f6fe] focus:bg-[#f9f6fe] hover:text-social-light-text-1 focus:text-social-light-text-1'
              )}
            >
              {option.label}
              {activeDropdownFilter.value === option.value && (
                <Check
                  className={cn(
                    'text-social-light-text-1 h-4 w-4',
                    isDark &&
                      'text-social-dark-text-1 hover:text-social-dark-text-1 focus:text-social-dark-text-1',
                    isDark &&
                      activeDropdownFilter.value === option.value &&
                      'text-social-light-text-1'
                  )}
                />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default memo(PostFilter);
