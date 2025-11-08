import React, { useState } from 'react';

import { ChevronDown, Plus, X } from 'lucide-react';

import LoadingSpinner from '@/components/loading-spinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { useGetInterests } from '@/lib/api/handlers/social/user/user.hooks';
import { Interest } from '@/lib/api/handlers/social/user/user.types';
import {
  isInterestSelected,
  toggleInterestSelection,
} from '@/lib/api/handlers/social/user/user.utils';
import { capitalize, cn } from '@/lib/utils';

interface InterestPopupProps {
  onInterestToggle: (interest: string) => void;
  onComplete: () => void;
  onClose: () => void;
  isDarkTheme?: boolean;
}

const InterestPopup = ({
  onInterestToggle,
  onComplete,
  onClose,
  isDarkTheme,
}: InterestPopupProps) => {
  const { data: { interests } = { interests: [] }, isLoading } =
    useGetInterests({
      page: 1,
      length: 100,
    });

  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const canComplete = selectedInterests.length >= 5;

  const handleInterestToggle = (interestSlug: string) => {
    setSelectedInterests((prev) => toggleInterestSelection(interestSlug, prev));
    onInterestToggle(interestSlug);
  };

  if (isLoading) {
    return (
      <div className={cn("flex h-[600px] w-[600px] items-center justify-center p-6", isDarkTheme ? 'bg-social-dark-bg' : 'bg-white')}>
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <div className={cn("w-[600px] p-6", isDarkTheme ? 'bg-social-dark-bg' : 'bg-white')}>
        <div className="mb-8">
          <h1 className={cn("h1-heading-bold font-secondary mb-2", isDarkTheme ? 'text-white' : 'text-social-primary-2-blue')}>
            Dive into your passion!
          </h1>
          <span className={cn("font-secondary text-sm lg:text-base 2xl:text-xl", isDarkTheme ? 'text-white/80' : 'text-social-light-text-1')}>
            Choose minimum 5 interest area of yours.
          </span>
        </div>

        <div className="flex max-h-[400px] flex-col gap-6 overflow-y-auto 2xl:max-h-[600px] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:h-20 [&::-webkit-scrollbar-thumb]:flex-shrink-0 [&::-webkit-scrollbar-thumb]:rounded-md [&::-webkit-scrollbar-thumb]:border-[0.5px] [&::-webkit-scrollbar-thumb]:border-[#C9C9C9] [&::-webkit-scrollbar-thumb]:bg-[#131D2F] [&::-webkit-scrollbar-track]:bg-transparent">
          {interests?.map((category) => (
            <InterestCard
              key={category.parent_slug || 'root'}
              label={category.parent_slug}
              parentSlug={category.parent_slug}
              isSelected={
                category.parent_slug
                  ? isInterestSelected(category.parent_slug, selectedInterests)
                  : false
              }
              onInterestToggle={handleInterestToggle}
              interests={category.interests}
              selectedInterests={selectedInterests}
              isDarkTheme={isDarkTheme}
            />
          ))}

          <div className="mt-auto flex w-full items-center justify-center gap-3 pt-6">
            <Button
              onClick={onComplete}
              disabled={!canComplete}
              className="max-w-[400px] flex-1 bg-[#1A91DA]  rounded-[24px] lg:rounded-[40px] px-[34px] py-3 text-white hover:bg-[#1A91DA]/80 disabled:opacity-50"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterestPopup;

interface SelectChipProps {
  label: string;
  slug?: string;
  isSelected: boolean;
  onClick: () => void;
  isDarkTheme?: boolean;
}

const SelectChip = ({ label, slug, isSelected, onClick, isDarkTheme }: SelectChipProps) => {
  return (
    <Badge
      onClick={onClick}
      className={cn(
        'flex h-[35px] cursor-pointer items-center gap-3 rounded-[8px] border p-[10px] transition-colors',
        isDarkTheme 
          ? cn(
              'border-social-dark-text-color bg-transparent',
              isSelected && 'bg-social-dark-highlight border-social-dark-highlight'
            )
          : cn(
              'border-social-light-text-1 bg-transparent',
              isSelected && 'bg-social-primary-2-blue border-social-primary-2-blue'
            )
      )}
    >
      <span className={cn(
        "font-tertiary text-sm font-light lg:text-base",
        isDarkTheme 
          ? 'text-white'
          : isSelected ? 'text-white' : 'text-social-light-text-1'
      )}>
        {label}
      </span>
      {isSelected ? (
        <X color={isDarkTheme ? "#fff" : "#fff"} height={20} width={20} />
      ) : (
        <Plus color={isDarkTheme ? "#fff" : "#2E134D"} height={20} width={20} />
      )}
    </Badge>
  );
};

interface InterestCardProps {
  label: string;
  parentSlug: string;
  isSelected: boolean;
  onInterestToggle: (interest: string) => void;
  interests: Interest[];
  selectedInterests: string[];
  isDarkTheme?: boolean;
}

const InterestCard = ({
  label,

  onInterestToggle,
  interests,
  selectedInterests,
  isDarkTheme,
}: InterestCardProps) => {
  const [showMore, setShowMore] = useState(false);
  const initialDisplayCount = 8;
  const displayedInterests = showMore
    ? interests
    : interests.slice(0, initialDisplayCount);
  const hasMoreInterests = interests.length > initialDisplayCount;

  return (
    <div className="flex flex-col gap-1">
      <div className="mb-3 flex items-center gap-2">
        <span></span>
        <span className={cn("3xl:text-2xl font-secondary text-sm lg:text-xl 2xl:text-2xl", isDarkTheme ? 'text-white' : 'text-social-primary-blue-gem')}>
          {capitalize(label)}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {displayedInterests.map((interest) => (
          <SelectChip
            key={interest._id}
            label={interest.name}
            slug={interest.slug}
            isSelected={isInterestSelected(interest.slug, selectedInterests)}
            onClick={() => onInterestToggle(interest.slug)}
            isDarkTheme={isDarkTheme}
          />
        ))}
      </div>

      {hasMoreInterests && (
        <div
          role="button"
          className="mt-4 flex cursor-pointer items-center gap-2"
          onClick={() => setShowMore(!showMore)}
        >
          <span className={cn("block h-[1px] w-full", isDarkTheme ? 'bg-[#C9C9C9]' : 'bg-social-light-text-1')} />
          <span
            role="button"
            className={cn("font-tertiary flex cursor-pointer items-center gap-1 text-sm font-light text-nowrap transition-all duration-300", isDarkTheme ? 'text-social-dark-text-bright-purple' : 'text-social-primary-2-blue')}
          >
            {showMore ? 'Show Less' : 'Show More'}
            <ChevronDown
              height={18}
              width={18}
              color={isDarkTheme ? "#1A91DA" : "#39089D"}
              className={cn(
                'transition-transform duration-300',
                showMore && 'rotate-180'
              )}
            />
          </span>
          <span className={cn("block h-[1px] w-full", isDarkTheme ? 'bg-[#C9C9C9]' : 'bg-social-light-text-1')} />
        </div>
      )}
    </div>
  );
};
