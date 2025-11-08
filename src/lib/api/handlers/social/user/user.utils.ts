import { Interest, IUser } from './user.types';

export const getUser = (): IUser | null => {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData) : null;
};

export const isInterestSelected = (
  interestSlug: string,
  selectedInterests: string[]
) => {
  return selectedInterests.includes(interestSlug);
};

export const toggleInterestSelection = (
  interestSlug: string,
  selectedInterests: string[]
) => {
  if (selectedInterests.includes(interestSlug)) {
    return selectedInterests.filter((slug) => slug !== interestSlug);
  } else {
    return [...selectedInterests, interestSlug];
  }
};

export const formattedInterests = (interests: Interest[]) => {
  const grouped: Record<string, Interest[]> = {};

  interests.forEach((interest) => {
    const parentSlug = interest.parent_slug;

    if (parentSlug === null || parentSlug === '') return;

    if (!grouped[parentSlug]) {
      grouped[parentSlug] = [];
    }

    const existingInterest = grouped[parentSlug].find(
      (existing) =>
        existing._id === interest._id || existing.slug === interest.slug
    );

    if (!existingInterest) {
      grouped[parentSlug].push(interest);
    }
  });

  const result = Object.keys(grouped).map((parentSlug) => {
    if (grouped[parentSlug].length === 0) return null;
    if (parentSlug === null || parentSlug === '') return null;

    return {
      parent_slug: parentSlug,
      interests: grouped[parentSlug],
    };
  });

  return result;
};
