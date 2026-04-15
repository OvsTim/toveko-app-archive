import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import Config from 'react-native-config';
import { authStore } from '@stores';
import { refreshResponseSchema } from './types/auth';

const BASE_URL = Config.API_URL ?? 'https://app.toweco.ru/api/v1/app';

export interface ApiRequestConfig {
  skipAuth?: boolean;
  _isRefreshRequest?: boolean;
  _allowSingleRefreshOn500?: boolean;
  _singleRefreshOn500Used?: boolean;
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
  const causeRaw = 'cause' in data ? (data as { cause?: unknown }).cause : undefined;
  const errorRaw = 'error' in data ? (data as { error?: unknown }).error : undefined;
  if (typeof causeRaw !== 'string' || typeof errorRaw !== 'string') return false;

  const normalizedCause = causeRaw.trim().toLowerCase();
  const normalizedError = errorRaw.trim().toLowerCase();

  return (
    normalizedCause === 'parse failed' &&
    (normalizedError === 'unathorized' || normalizedError === 'unauthorized')
  );
}

function isAuthFailure(error: { response?: { status?: number; data?: unknown } }): boolean {
  if (error.response?.status === 401) return true;
  return is500ParseFailedAuthBody(error);
}

function isSingle500RefreshCandidate(
  error: { response?: { status?: number } },
  config: ApiRequestConfig | undefined,
): boolean {
  return (
    error.response?.status === 500 &&
    config?._allowSingleRefreshOn500 === true &&
    config._singleRefreshOn500Used !== true
  );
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
  if (token != null) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }
  if (accountId != null) {
    config.headers['X-Account-Id'] = String(accountId);
  } else {
    delete config.headers['X-Account-Id'];
  }
  return config;
});

let refreshInFlight:
  | Promise<import('./types/auth').RefreshResponse['token']>
  | null = null;

function forceAuthResetAfterRefreshFailure(): void {
  if (!authStore.isAuthenticated) return;
  authStore.logout();
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalConfig = error.config as (typeof error.config) & ApiRequestConfig;
    const shouldRefresh =
      isAuthFailure(error) || isSingle500RefreshCandidate(error, originalConfig);
    if (!shouldRefresh || originalConfig._isRefreshRequest) {
      return Promise.reject(error);
    }
    if (isSingle500RefreshCandidate(error, originalConfig)) {
      originalConfig._singleRefreshOn500Used = true;
    }
    const refreshKey = authStore.refreshKey;
    if (!refreshKey) {
      forceAuthResetAfterRefreshFailure();
      return Promise.reject(error);
    }
    try {
      if (!refreshInFlight) {
        refreshInFlight = (async () => {
          const refreshConfig = { _isRefreshRequest: true } as
            import('axios').AxiosRequestConfig & ApiRequestConfig;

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
      forceAuthResetAfterRefreshFailure();
      return Promise.reject(error);
    }
  },
);
