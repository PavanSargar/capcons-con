// Load credentials from environment variables
const getCalendarCredentials = () => {
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(
    /\\n/g,
    '\n'
  );

  if (!privateKey) {
    throw new Error(
      'GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY is not defined in environment variables'
    );
  }

  return {
    type: process.env.GOOGLE_SERVICE_ACCOUNT_TYPE || 'service_account',
    project_id: process.env.GOOGLE_SERVICE_ACCOUNT_PROJECT_ID || '',
    private_key_id: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY_ID || '',
    private_key: privateKey,
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_CLIENT_EMAIL || '',
    client_id: process.env.GOOGLE_SERVICE_ACCOUNT_CLIENT_ID || '',
    auth_uri:
      process.env.GOOGLE_SERVICE_ACCOUNT_AUTH_URI ||
      'https://accounts.google.com/o/oauth2/auth',
    token_uri:
      process.env.GOOGLE_SERVICE_ACCOUNT_TOKEN_URI ||
      'https://oauth2.googleapis.com/token',
    auth_provider_x509_cert_url:
      process.env.GOOGLE_SERVICE_ACCOUNT_AUTH_PROVIDER_CERT_URL ||
      'https://www.googleapis.com/oauth2/v1/certs',
    client_x509_cert_url:
      process.env.GOOGLE_SERVICE_ACCOUNT_CLIENT_CERT_URL || '',
    universe_domain:
      process.env.GOOGLE_SERVICE_ACCOUNT_UNIVERSE_DOMAIN || 'googleapis.com',
  };
};

export const CALENDAR_CONFIG = {
  // Google Calendar API scopes
  scopes: [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/calendar.events',
  ] as string[],

  // Service account credentials from environment variables
  credentials: getCalendarCredentials(),

  // Calendar settings
  calendarId:
    process.env.GOOGLE_CALENDAR_ID ||
    '1b9ff245858c0a8a4af27e3f1109bd6e80c5a94d38015155801670117fc4c106@group.calendar.google.com',
  timezone: process.env.CALENDAR_TIMEZONE || 'UTC',

  // Meeting slot configuration
  slots: {
    startHour: 8,
    endHour: 10,
    duration: 20,
  },
} as const;

export type CalendarConfig = typeof CALENDAR_CONFIG;
