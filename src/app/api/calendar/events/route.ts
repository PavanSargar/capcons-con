import { NextRequest, NextResponse } from 'next/server';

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { startTime, endTime, attendeeEmail, attendeeName, description } =
      body;

    if (!startTime || !endTime || !attendeeEmail) {
      return NextResponse.json(
        { error: 'startTime, endTime, and attendeeEmail are required' },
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

    const event = {
      summary: `CapCons Demo with ${attendeeName || attendeeEmail}`,
      description: `${description || 'CapCons platform demo and overview'}\n\nAttendee: ${attendeeName || 'Not provided'} (${attendeeEmail})`,
      start: {
        dateTime: startTime,
        timeZone: CALENDAR_CONFIG.timezone,
      },
      end: {
        dateTime: endTime,
        timeZone: CALENDAR_CONFIG.timezone,
      },
      // attendees: [
      //   {
      //     email: attendeeEmail,
      //     displayName: attendeeName || undefined,
      //     responseStatus: 'needsAction'
      //   },
      // ],
      // conferenceData: {
      //   createRequest: {
      //     requestId: Math.random().toString(36).substring(7),
      //     conferenceSolutionKey: {
      //       type: "hangoutsMeet",
      //     },
      //   },
      // },
      reminders: {
        useDefault: false,
        overrides: [
          {
            method: 'email',
            minutes: 30,
          },
          {
            method: 'popup',
            minutes: 10,
          },
        ],
      },
      guestsCanInviteOthers: false,
      guestsCanModify: false,
      guestsCanSeeOtherGuests: false,
    };

    const meeting = await calendar.events.insert({
      calendarId: calendarId,
      conferenceDataVersion: 1,
      sendNotifications: true,
      sendUpdates: 'all',
      requestBody: event,
    });

    if (meeting?.data) {
      return NextResponse.json({
        success: true,
        message: 'Meeting has been scheduled successfully',
        eventId: meeting.data.id,
        meetingLink: meeting.data.conferenceData?.entryPoints?.[0]?.uri,
      });
    } else {
      console.error('❌ Meeting data is null or undefined');
      return NextResponse.json(
        { error: 'Failed to create meeting - no meeting data returned' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('❌ Error creating meeting:', error);

    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }

    if (error && typeof error === 'object' && 'code' in error) {
      console.error('Google API Error Code:', (error as any).code);
      console.error('Google API Error Details:', (error as any).errors);
    }

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';

    return NextResponse.json(
      {
        error: 'Failed to create meeting',
        details: errorMessage,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
