import apiClient from '../../fetch-client';
import { API_ENDPOINTS } from '../../config';
import { ApiResponse, Event, EventResponse } from '../../types';

export const eventApi = {
  getEvents: async (params?: {
    page?: number;
    length?: number;
    mode?: 'online' | 'offline';
    active?: boolean;
    event_type?: string;
  }): Promise<EventResponse> => {
    return apiClient(API_ENDPOINTS.events.list, 'GET', params);
  },

  getEventById: async (id: string): Promise<{ event: Event }> => {
    const endpoint = API_ENDPOINTS.events.byId(id);
    return apiClient(endpoint, 'GET');
  },

  getHighlightedEvents: async (params?: {
    page?: number;
    length?: number;
    mode?: 'online' | 'offline';
    active?: boolean;
  }): Promise<EventResponse> => {
    return apiClient(API_ENDPOINTS.events.highlighted, 'GET', params);
  },

  getEventsByType: async (params: {
    event_type: string;
    page?: number;
    length?: number;
    mode?: 'online' | 'offline';
    active?: boolean;
  }): Promise<EventResponse> => {
    return apiClient(API_ENDPOINTS.events.list, 'GET', params);
  },

  getEventsByMode: async (params: {
    mode: 'online' | 'offline';
    page?: number;
    length?: number;
    active?: boolean;
    event_type?: string;
  }): Promise<EventResponse> => {
    return apiClient(API_ENDPOINTS.events.list, 'GET', params);
  },

  getActiveEvents: async (params?: {
    active?: boolean;
    page?: number;
    length?: number;
    mode?: 'online' | 'offline';
    event_type?: string;
  }): Promise<EventResponse> => {
    return apiClient(API_ENDPOINTS.events.list, 'GET', {
      active: true,
      ...params,
    });
  },
};
