import apiClient from '../../fetch-client';
import { API_ENDPOINTS } from '../../config';
import { ApiResponse, Blog, BlogCategoryResponse } from '../../types';

export const blogApi = {
  getBlogs: async (params?: {
    page?: number;
    length?: number;
  }): Promise<ApiResponse<Blog[]>> => {
    return apiClient(API_ENDPOINTS.blogs.list, 'GET', params);
  },

  getBlogBySlug: async (slug: string): Promise<ApiResponse<Blog>> => {
    const endpoint = API_ENDPOINTS.blogs.bySlug(slug);
    return apiClient(endpoint, 'GET');
  },

  getArchivedBlogs: async (params?: {
    page?: number;
    length?: number;
  }): Promise<ApiResponse<Blog[]>> => {
    return apiClient(API_ENDPOINTS.blogs.archivedList, 'GET', params);
  },

  getBlogsByCategory: async (params: {
    category: string[];
    page?: number;
    length?: number;
  }): Promise<ApiResponse<Blog[]>> => {
    return apiClient(API_ENDPOINTS.blogs.list, 'GET', params);
  },

  getBlogCategories: async (params?: {
    page?: number;
    limit?: number;
    circleId?: string;
  }): Promise<BlogCategoryResponse> => {
    const endpoint = API_ENDPOINTS.blogs.categories(params);
    return apiClient(endpoint, 'GET');
  },
};
