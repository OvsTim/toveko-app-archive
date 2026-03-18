import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { authStore } from '@stores';
import { refreshResponseSchema } from './types/auth';

const BASE_URL = 'https://dev.app.toweco.ru/api/v1/app';

export interface ApiRequestConfig {
  skipAuth?: boolean;
  _isRefreshRequest?: boolean;
}

function isAuthEndpoint(url: string): boolean {
  const path = url.replace(BASE_URL, '') || url;
  return path.includes('/token') || path.includes('/login');
}

function is500ParseFailedAuthBody(error: { response?: { status?: number; data?: unknown } }): boolean {
  const { response } = error;
  if (response?.status !== 500) return false;
  const data = response.data;
  if (typeof data !== 'object' || data === null) return false;
  return (
    'cause' in data &&
    'error' in data &&
    (data as { cause: unknown; error: unknown }).cause === 'parse failed' &&
    (data as { cause: unknown; error: unknown }).error === 'unathorized'
  );
}

function isAuthFailure(error: { response?: { status?: number; data?: unknown } }): boolean {
  if (error.response?.status === 401) return true;
  return is500ParseFailedAuthBody(error);
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const custom = config as InternalAxiosRequestConfig & ApiRequestConfig;
  if (custom._isRefreshRequest || custom.skipAuth || isAuthEndpoint(config.url ?? '')) {
    return config;
  }
  const token = authStore.accessToken;
  const accountId = authStore.accountId;
  console.warn('[api][request] auth', {
    url: config.url,
    bearer: token,
    refreshKey: authStore.refreshKey,
    accountId,
  });
  if (config.headers.Authorization == null && token != null) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (accountId != null) {
    config.headers['X-Account-Id'] = String(accountId);
  }
  return config;
});

let refreshInFlight:
  | Promise<import('./types/auth').RefreshResponse['token']>
  | null = null;

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalConfig = error.config as (typeof error.config) & ApiRequestConfig;
    if (!isAuthFailure(error) || originalConfig._isRefreshRequest) {
      return Promise.reject(error);
    }
    const refreshKey = authStore.refreshKey;
    if (!refreshKey) {
      console.warn('[auth][refresh] no refreshKey in store; skip refresh');
      return Promise.reject(error);
    }
    try {
      const oldAccessToken = authStore.accessToken;
      const accountId = authStore.accountId;
      const requestAuthHeader = (originalConfig?.headers as { Authorization?: unknown } | undefined)
        ?.Authorization;
      console.warn('[auth][refresh] refreshKey:', refreshKey, 'exists?', Boolean(refreshKey));
      console.warn('[auth][refresh] bearer:', oldAccessToken, 'requestAuth:', requestAuthHeader);

      if (!refreshInFlight) {
        refreshInFlight = (async () => {
          const refreshConfig = {
            _isRefreshRequest: true,
            headers: {
              ...(accountId != null ? { 'X-Account-Id': String(accountId) } : {}),
              ...(oldAccessToken ? { Authorization: `Bearer ${oldAccessToken}` } : {}),
            },
          } as import('axios').AxiosRequestConfig & ApiRequestConfig;

          const { data } = await apiClient.post<unknown>('/refresh', { refreshKey }, refreshConfig);
          const parsed = refreshResponseSchema.safeParse(data);
          if (!parsed.success) {
            throw error;
          }

          const { token } = parsed.data;
          authStore.setAccessToken(token.accessKey);
          authStore.setRefreshKey(token.refreshKey);
          authStore.setAccountId(token.id);
          return token;
        })().finally(() => {
          refreshInFlight = null;
        });
      }

      const token = await refreshInFlight;

      // Do not invalidate React Query cache on refresh; see openspec/changes/no-invalidate-data-on-refresh.
      originalConfig.headers = originalConfig.headers ?? {};
      originalConfig.headers.Authorization = `Bearer ${token.accessKey}`;
      if (authStore.accountId != null) {
        originalConfig.headers['X-Account-Id'] = String(authStore.accountId);
      }
      return apiClient(originalConfig);
    } catch {
      return Promise.reject(error);
    }
  },
);
