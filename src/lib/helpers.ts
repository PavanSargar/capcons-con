import {
  AgendaApiItem,
  Blog,
  Event,
  EventAddress,
  EventSpeaker,
} from './api/types';
import { LOCAL_STORAGE_KEYS } from './config/local-storage-keys';

// ====== BLOG HELPERS ======

// Helper function to extract description from content or use SEO description
export const getBlogDescription = (blog: Blog): string => {
  if (blog?.seo?.description) {
    return blog?.seo?.description;
  }
  try {
    const contentObj = JSON.parse(blog?.content || '{}');
    const firstParagraph = contentObj?.root?.children?.[0]?.children?.[0]?.text;
    return firstParagraph || 'No description available';
  } catch {
    return 'No description available';
  }
};

export const getPrimaryCategory = (blog: Blog): string => {
  return blog?.categories?.[0] || 'General';
};

// ====== EVENT HELPERS ======

export const formatEventDate = (dateString?: string): string => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear().toString().slice(-2);
    return `${day} ${month}' ${year}`;
  } catch {
    return '';
  }
};

export const formatEventDateMobile = (dateString?: string): string => {
  if (!dateString) return '';
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: '2-digit',
    });
  } catch {
    return '';
  }
};

export const formatEventTime = (dateString?: string): string => {
  if (!dateString) return '';
  try {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return '';
  }
};

export const formatEventDateTime = (
  dateTimeString?: string
): { date: string; time: string } => {
  try {
    if (!dateTimeString) return { date: 'TBD', time: 'TBD' };
    const date = new Date(dateTimeString);
    const formattedDate = date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: '2-digit',
    });
    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    return { date: formattedDate, time: formattedTime };
  } catch (error) {
    return { date: 'TBD', time: 'TBD' };
  }
};

export const formatEventLocationFromAddress = (
  address?: Event['address']
): string => {
  const parts = [];
  if (address?.address) parts.push(address.address);
  if (address?.city) parts.push(address.city);
  if (address?.country) parts.push(address.country);
  return parts.join(', ') || 'TBD';
};

export const formatEventType = (eventType?: string): string => {
  return eventType
    ? eventType.charAt(0).toUpperCase() + eventType.slice(1)
    : 'Event';
};

export const convertEventSpeakersToSpeakers = (
  eventSpeakers?: EventSpeaker[]
): Array<{
  id: number;
  name: string;
  profession: string;
  image?: string;
}> => {
  if (!eventSpeakers) return [];

  return eventSpeakers.map((speaker, index) => ({
    id: index + 1,
    name: speaker?.name || '',
    profession: speaker?.profession || '',
    image: speaker?.image,
  }));
};

export const parseEventAgenda = (
  agendaString?: string
): Array<{
  time: string;
  activity: string;
}> => {
  if (!agendaString) return [];

  try {
    return JSON.parse(agendaString);
  } catch {
    return [];
  }
};

export const transformAgendaToString = (agenda?: AgendaApiItem[]): string => {
  if (!agenda || !Array.isArray(agenda)) return '';

  try {
    const formattedAgenda = agenda.map((item) => ({
      time: `${new Date(item.start_time).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })} - ${new Date(item.end_time).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })}`,
      activity: item.title,
    }));

    return JSON.stringify(formattedAgenda);
  } catch {
    return '';
  }
};

// Transform API address to EventAddress interface
export const transformApiAddressToEventAddress = (
  apiAddress?: Event['address']
): EventAddress | undefined => {
  if (!apiAddress) return undefined;

  return {
    venue: apiAddress.address || '',
    street: '',
    city: apiAddress.city || '',
    state: apiAddress.state || '',
    country: apiAddress.country || '',
    pincode: apiAddress.pincode || '',
  };
};

export const getEventPrice = (
  offerPrice?: number,
  regularPrice?: number
): number => {
  return offerPrice ?? regularPrice ?? 0;
};

// ====== CURRENCY HELPERS ======

/**
 * Get currency symbol from currency code
 * @param currencyCode - ISO currency code (e.g., 'USD', 'INR', 'EUR')
 * @returns Currency symbol or the original code if not found
 */
export const getCurrencySymbol = (currencyCode?: string): string => {
  if (!currencyCode) return '$'; // Default to USD symbol

  const currencyMap: Record<string, string> = {
    // Major world currencies
    USD: '$', // US Dollar
    EUR: '€', // Euro
    INR: '₹', // Indian Rupee
    GBP: '£', // British Pound
    JPY: '¥', // Japanese Yen
    CNY: '¥', // Chinese Yuan
    AED: 'د.إ', // UAE Dirham
    SAR: '﷼', // Saudi Riyal
    CAD: 'C$', // Canadian Dollar
    AUD: 'A$', // Australian Dollar
    CHF: 'CHF', // Swiss Franc
    SGD: 'S$', // Singapore Dollar
  };

  return currencyMap[currencyCode.toUpperCase()] || currencyCode;
};

/**
 * Converts price from INR to USD or vice versa
 * @param amount - The amount to convert
 * @param fromCurrency - Source currency ('INR' or 'USD')
 * @param toCurrency - Target currency ('INR' or 'USD')
 * @returns Converted amount
 */
export const convertCurrency = (
  amount: number,
  fromCurrency: 'INR' | 'USD',
  toCurrency: 'INR' | 'USD'
): number => {
  if (fromCurrency === toCurrency) return amount;

  // Exchange rate: 1 USD = 83 INR (approximate rate)
  const USD_TO_INR_RATE = 83;

  if (fromCurrency === 'INR' && toCurrency === 'USD') {
    return Math.round((amount / USD_TO_INR_RATE) * 100) / 100; // Round to 2 decimal places
  }

  if (fromCurrency === 'USD' && toCurrency === 'INR') {
    return Math.round(amount * USD_TO_INR_RATE * 100) / 100; // Round to 2 decimal places
  }

  return amount;
};

/**
 * Formats price with currency symbol and appropriate formatting
 * @param amount - The price amount
 * @param currency - Currency code ('INR' or 'USD')
 * @param isCustom - Whether this is a custom price (returns 'Custom' string)
 * @returns Formatted price string
 */
export const formatPrice = (
  amount: number | string,
  currency: 'INR' | 'USD',
  isCustom: boolean = false
): string => {
  if (isCustom || amount === 'Custom') return 'Custom';

  const numericAmount =
    typeof amount === 'string' ? parseFloat(amount) : amount;
  const symbol = getCurrencySymbol(currency);

  if (currency === 'USD') {
    return `${symbol}${numericAmount.toFixed(2)}`;
  } else {
    return `${symbol}${numericAmount.toFixed(2)}`;
  }
};

export const isNewUser = (): boolean => {
  const isOnboarding = localStorage.getItem(
    LOCAL_STORAGE_KEYS.START_ONBOARDING
  );
  return isOnboarding === 'true';
};

export const getNewUserOnboardingStatus = () => {
  const isOnboarding = localStorage.getItem(
    LOCAL_STORAGE_KEYS.START_ONBOARDING
  );
  const isOnboardingFinished =
    localStorage.getItem(LOCAL_STORAGE_KEYS.FINISH_ONBOARDING) === 'true';
  const userData = JSON.parse(
    localStorage.getItem(LOCAL_STORAGE_KEYS.USER_SIGNUP_DATA) || '{}'
  );
  const isNewUser = userData?.is_new_user;

  return {
    isOnboarding,
    isOnboardingFinished,
    isNewUser,
  };
};
