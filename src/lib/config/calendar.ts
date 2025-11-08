import calendarCredentials from '../../../calendar-json-config.json';

export const CALENDAR_CONFIG = {
  // Google Calendar API scopes
  scopes: [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/calendar.events',
  ] as string[],

  // Service account credentials from calendar-json-config.json
  // TODO: Move these to environment variables for production
  credentials: calendarCredentials,

  // Calendar settings
  calendarId:
    '1b9ff245858c0a8a4af27e3f1109bd6e80c5a94d38015155801670117fc4c106@group.calendar.google.com', // CapCons Demo Meetings calendar
  timezone: process.env.CALENDAR_TIMEZONE || 'UTC',

  // Meeting slot configuration
  slots: {
    startHour: 8,
    endHour: 10,
    duration: 20,
  },
} as const;

export type CalendarConfig = typeof CALENDAR_CONFIG;
