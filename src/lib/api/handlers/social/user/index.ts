import axiosClient from '@/lib/api/client-api-request';
import { API_ENDPOINTS } from '@/lib/api/config';

import { IInterestResponse, IUserResponse } from './user.types';

const userApi = {
  getUser: async () => {
    const response = await axiosClient.get<IUserResponse>(
      API_ENDPOINTS.user.me
    );
    return response.data;
  },
  getInterests: async (params?: { page?: number; length?: number }) => {
    const response = await axiosClient.get<IInterestResponse>(
      API_ENDPOINTS.user.onboarding.interests,
      {
        params,
        withCredentials: false,
      }
    );
    return response.data;
  },
};

export default userApi;
