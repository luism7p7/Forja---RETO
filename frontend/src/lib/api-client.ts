import axios, { AxiosError } from 'axios';
import { ApiError, type ApiErrorBody } from '../types/api.types';
import { clearToken, getToken } from './token-storage';

const baseURL =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  'http://localhost:3000/api/v1';

export const apiClient = axios.create({ baseURL });

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    const status = error.response?.status;
    const body = error.response?.data;

    if (status === 401) {
      clearToken();
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    if (body && body.success === false && body.error) {
      return Promise.reject(new ApiError(status ?? 0, body));
    }

    return Promise.reject(error);
  },
);
