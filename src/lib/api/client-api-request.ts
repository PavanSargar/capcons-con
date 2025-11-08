import axios, { AxiosInstance } from 'axios';

import { API_CONFIG } from './config';

const axiosClient: AxiosInstance = axios.create({
  baseURL:
    typeof window !== 'undefined'
      ? `${window.location.origin}${API_CONFIG.proxyBaseUrl}`
      : API_CONFIG.baseUrl,
  timeout: 10000,
  withCredentials: true,
});

axiosClient.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  } else {
    config.headers['Content-Type'] = 'application/json';
  }
  return config;
});

export default axiosClient;
