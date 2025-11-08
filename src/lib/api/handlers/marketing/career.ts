import apiClient from '../../fetch-client';
import { API_ENDPOINTS } from '../../config';
import { Job } from '../../types';

export const careerApi = {
  getJobs: async (params?: {
    page?: number;
    length?: number;
  }): Promise<{ data: Job[] }> => {
    return apiClient(API_ENDPOINTS.career.list, 'GET', params);
  },

  getJobById: async (id: string): Promise<{ details: { data: Job } }> => {
    return apiClient(API_ENDPOINTS.career.byId, 'GET', { id });
  },
};
