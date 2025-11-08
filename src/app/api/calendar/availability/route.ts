import { NextRequest, NextResponse } from 'next/server';

import {
  add,
  endOfDay,
  format,
  isAfter,
  isBefore,
  parse,
  startOfDay,
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { google } from 'googleapis';

import { CALENDAR_CONFIG } from '@/lib/config/calendar';

const initGoogleCalendar = async () => {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: CALENDAR_CONFIG.credentials,
      scopes: CALENDAR_CONFIG.scopes,
    });

    const calendar = google.calendar({ version: 'v3', auth });
    return calendar;
  } catch (error) {
    console.error('Error initializing Google Calendar API:', error);
    throw error;
  }
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const timezone = CALENDAR_CONFIG.timezone;

    if (!date) {
      return NextResponse.json(
        { error: 'Date parameter is required' },
        { status: 400 }
      );
    }

    const calendar = await initGoogleCalendar();
    const calendarId = CALENDAR_CONFIG.calendarId;

    if (!calendarId) {
      return NextResponse.json(
        { error: 'Calendar ID not configured' },
        { status: 500 }
      );
    }

    const parsedDate = parse(date, 'yyyy-MM-dd', new Date());
    const zonedStartOfDay = toZonedTime(startOfDay(parsedDate), timezone);
    const zonedEndOfDay = toZonedTime(endOfDay(parsedDate), timezone);

    const eventsResponse = await calendar.events.list({
      calendarId: calendarId,
      timeMin: zonedStartOfDay.toISOString(),
      timeMax: zonedEndOfDay.toISOString(),
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = eventsResponse.data.items || [];

    const availableSlots = [];
    const {
      startHour,
      endHour,
      duration: slotDuration,
    } = CALENDAR_CONFIG.slots;

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += slotDuration) {
        const slotTime = toZonedTime(
          new Date(
            parsedDate.getFullYear(),
            parsedDate.getMonth(),
            parsedDate.getDate(),
            hour,
            minute,
            0
          ),
          timezone
        );

        const slotEnd = add(slotTime, { minutes: slotDuration });

        const hasConflict = events.some((event: any) => {
          const eventStart = new Date(
            event.start?.dateTime || event.start?.date || ''
          );
          const eventEnd = new Date(
            event.end?.dateTime || event.end?.date || ''
          );
          return isBefore(slotTime, eventEnd) && isAfter(slotEnd, eventStart);
        });

        if (!hasConflict) {
          availableSlots.push({
            time: format(slotTime, 'HH:mm'),
            startTime: slotTime.toISOString(),
            endTime: slotEnd.toISOString(),
          });
        }
      }
    }

    return NextResponse.json({ availableSlots });
  } catch (error) {
    console.error('Error fetching available slots:', error);
    return NextResponse.json(
      { error: 'Failed to fetch available slots' },
      { status: 500 }
    );
  }
}
