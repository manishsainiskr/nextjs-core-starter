'use client';

import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import { apiConfig } from '@/config/api';
import { routes } from '@/config/routes';
import { refreshSessionWithLock } from '@/lib/auth/refresh';
import { springBootApiAdapter } from './adapter';
import { normalizeApiError } from './errors';
import type { ApiResponse } from '@/types/api';

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retryAttempted?: boolean;
}

function createCorrelationId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function performSessionRefresh(): Promise<boolean> {
  const response = await fetch(routes.api.auth.refresh, {
    method: 'POST',
    credentials: 'include',
  });
  return response.ok;
}

export function createApiClient(): AxiosInstance {
  const instance = axios.create({
    baseURL: apiConfig.publicBaseUrl,
    timeout: apiConfig.timeoutMs,
    withCredentials: true,
    headers: {
      Accept: 'application/json',
      [apiConfig.headers.apiVersion]: apiConfig.version,
    },
  });

  instance.interceptors.request.use((config) => {
    if (
      config.baseURL &&
      config.url &&
      config.baseURL.startsWith('/') &&
      config.url.startsWith(`${config.baseURL}/`)
    ) {
      config.url = config.url.slice(config.baseURL.length);
    }
    config.headers.set(apiConfig.headers.correlationId, createCorrelationId());
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as RetryableRequestConfig | undefined;
      const status = error.response?.status;
      const isRefreshEndpoint = originalRequest?.url?.includes(routes.api.auth.refresh);

      if (
        status === 401 &&
        originalRequest &&
        !originalRequest._retryAttempted &&
        !isRefreshEndpoint
      ) {
        originalRequest._retryAttempted = true;
        const refreshed = await refreshSessionWithLock(performSessionRefresh);
        if (refreshed) {
          return instance.request(originalRequest);
        }
      }

      return Promise.reject(normalizeApiError(error));
    },
  );

  return instance;
}

export const apiClient = createApiClient();

export async function apiRequest<T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
  const response = await apiClient.request<unknown>(config);
  const correlationId =
    typeof response.headers?.[apiConfig.headers.correlationId] === 'string'
      ? response.headers[apiConfig.headers.correlationId]
      : undefined;
  return springBootApiAdapter.unwrap<T>(response.data, correlationId);
}

export async function uploadFiles<T>(
  url: string,
  formData: FormData,
  onProgress?: (percent: number) => void,
  signal?: AbortSignal,
): Promise<ApiResponse<T>> {
  return apiRequest<T>({
    url,
    method: 'POST',
    data: formData,
    signal,
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (onProgress && event.total && event.total > 0) {
        onProgress(Math.round((event.loaded * 100) / event.total));
      }
    },
  });
}
