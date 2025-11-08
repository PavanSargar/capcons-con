export const GTM_CONFIG = {
  GTM_ID: process.env.NEXT_PUBLIC_GTM_ID || 'GTM-XXXXXXXXX',

  ENABLED:
    process.env.NODE_ENV === 'production' ||
    process.env.NEXT_PUBLIC_GTM_ENABLED === 'true',
} as const;
