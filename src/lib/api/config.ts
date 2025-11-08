export const API_CONFIG = {
  baseUrl: 'https://v1.api.capcons.ai',
  proxyBaseUrl: '/api/capcons',
  timeout: 5000,
  retries: 2,
  retryDelay: 500,
  headers: {
    'Content-Type': 'application/json',
  },
} as const;

export const COOKIE_NAMES = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
} as const;

export const getCookieConfig = (
  name: string,
  value: string,
  maxAge?: number
) => {
  return {
    name,
    value,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAge || 60 * 60 * 24 * 7, // 7 days default
  };
};

export const API_ENDPOINTS = {
  blogs: {
    list: '/blogs/mblog/list/674e9cf6477a49f180248d72',
    archivedList: '/blogs/mblog/archived/674e9cf6477a49f180248d72',
    bySlug: (slug: string) => `/blogs/mblog/${slug}`,
    featured: '/blogs/mblog/featured/674e9cf6477a49f180248d72',
    categories: (params?: {
      page?: number;
      limit?: number;
      circleId?: string;
    }) => {
      const defaultParams = {
        page: params?.page || 1,
        limit: params?.limit || 10,
        circleId: params?.circleId || '674e9cf6477a49f180248d72',
      };
      return `/blogs/mblog/categories?page=${defaultParams.page}&length=${defaultParams.limit}&circleID=${defaultParams.circleId}`;
    },
  },
  events: {
    list: 'utils/event/list',
    byId: (id: string) => `utils/event/${id}`,
    highlighted: 'event/highlight',
  },
  career: {
    list: '/utils/jobs',
    byId: '/utils/job',
  },
  faqs: {
    list: '/utils/faqs',
    categories: '/utils/faq/categories',
  },
  auth: {
    login: '/auth/login',
    signup: '/auth/register',
    logout: '/auth/logout',
    forgotPassword: '/auth/forget-password',
    resetPassword: '/auth/forget-password/reset',
    refresh: '/auth/refresh',
    verify: '/auth/verify',
    resendOtp: '/auth/resend-otp',
    socialAuth: {
      google: '/auth/social/google',
      apple: '/auth/social/apple',
    },
  },

  user: {
    me: '/users/profile/self',
    onboarding: {
      interests: '/utils/interests',
    },
  },
  calendar: {
    availability: '/api/calendar/availability',
    events: '/api/calendar/events',
  },
} as const;

export const defaultFetchOptions: RequestInit = {
  headers: API_CONFIG.headers,
};
