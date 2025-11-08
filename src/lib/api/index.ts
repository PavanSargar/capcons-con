// Export all API handlers
export { blogApi } from './handlers/marketing/blogs';
export { eventApi } from './handlers/marketing/events';
export { careerApi } from './handlers/marketing/career';

// Export server-side axios client
export { default as serverApiRequest } from './server-api-request';

// Export types
export type {
  ApiResponse,
  Blog,
  Event,
  EventResponse,
  EventAddress,
  EventApiAddress,
  EventSpeaker,
  EventSeo,
  AgendaApiItem,
  Speaker,
  AgendaItem,
  ApiError,
  PaginatedResponse,
} from './types';

// Export configuration and endpoints
export { API_CONFIG, API_ENDPOINTS } from './config';

export { default as apiClient } from './fetch-client';
