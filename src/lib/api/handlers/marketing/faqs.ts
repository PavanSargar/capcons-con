import apiClient from '../../fetch-client';
import { API_ENDPOINTS } from '../../config';
import { FaqCategoryResponse, FaqResponse } from '../../types';

export const faqApi = {
  getFaqs: async (params?: {
    page?: number;
    length?: number;
    search?: string;
  }): Promise<FaqResponse> => {
    return apiClient(API_ENDPOINTS.faqs.list, 'GET', params);
  },
  getFaqsByCategory: async (params?: {
    category: string;
    page?: number;
    length?: number;
  }): Promise<FaqResponse> => {
    return apiClient(API_ENDPOINTS.faqs.list, 'GET', params);
  },
  getFaqCategories: async (): Promise<FaqCategoryResponse> => {
    return apiClient(API_ENDPOINTS.faqs.categories, 'GET');
  },
};
