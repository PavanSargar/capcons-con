import { API_ENDPOINTS } from '../config';

export interface AvailableSlot {
  time: string;
  startTime: string;
  endTime: string;
}

export interface CreateMeetingRequest {
  startTime: string;
  endTime: string;
  attendeeEmail: string;
  attendeeName?: string;
  description?: string;
}

export interface CreateMeetingResponse {
  success: boolean;
  message: string;
  eventId?: string;
  meetingLink?: string;
}

// Local API client for Next.js API routes (calendar endpoints)
const localApiClient = async (
  endpoint: string,
  method: 'GET' | 'POST' = 'GET',
  data?: any
) => {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const url = baseUrl + endpoint;
  let body: string | undefined;

  if (method === 'POST' && data) {
    body = JSON.stringify(data);
  }

  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    ...(body && { body }),
  });

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return response.json();
};

export const calendarApi = {
  // Get available time slots for a specific date
  getAvailableSlots: async (date: string): Promise<{ availableSlots: AvailableSlot[] }> => {
    return localApiClient(`${API_ENDPOINTS.calendar.availability}?date=${date}`, 'GET');
  },

  // Create a new meeting
  createMeeting: async (data: CreateMeetingRequest): Promise<CreateMeetingResponse> => {
    return localApiClient(API_ENDPOINTS.calendar.events, 'POST', data);
  },
};
