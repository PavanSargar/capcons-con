'use server';

import { cookies } from 'next/headers';

import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

import { API_CONFIG, getCookieConfig } from './config';

export const serverApiRequest = axios.create({
  baseURL: API_CONFIG.baseUrl,
  timeout: API_CONFIG.timeout,
  withCredentials: true,
});

serverApiRequest.interceptors.response.use(
  async (response) => {
    const cookieStore = await cookies();
    const setCookieHeader = response.headers['set-cookie'];

    if (setCookieHeader) {
      const cookies = Array.isArray(setCookieHeader)
        ? setCookieHeader
        : [setCookieHeader];

      cookies.forEach((cookieString) => {
        const [nameValue, ...options] = cookieString.split(';');
        const [name, value] = nameValue.split('=');

        if (name && value) {
          // Extract maxAge from options if present
          let maxAge: number | undefined;
          const maxAgeOption = options.find((opt) =>
            opt.trim().startsWith('Max-Age=')
          );
          if (maxAgeOption) {
            maxAge = parseInt(maxAgeOption.split('=')[1]);
          }

          const cookieConfig = getCookieConfig(
            name.trim(),
            value.trim(),
            maxAge
          );
          cookieStore.set(cookieConfig);
        }
      });
    }

    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle 401 errors (unauthorized)
    if (error.response?.status === 401 && !originalRequest._retry) {
    }

    return Promise.reject(error);
  }
);

serverApiRequest.interceptors.request.use(
  async (config) => {
    const cookieStore = await cookies();
    const allCookies = cookieStore.getAll();

    if (allCookies.length > 0) {
      const cookieHeader = allCookies
        .map((item) => `${item.name}=${item.value}`)
        .join('; ');

      if (cookieHeader) {
        config.headers['Cookie'] = cookieHeader;
      }
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    } else {
      config.headers['Content-Type'] = 'application/json';
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default serverApiRequest;
