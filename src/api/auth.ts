import { apiClient } from './client';
import { authStore } from '@stores';
import {
  tokenRequestSchema,
  tokenResponseSchema,
  loginRequestSchema,
  loginResponseSchema,
  refreshRequestSchema,
  refreshResponseSchema,
  type TokenResponse,
  type LoginResponse,
  type RefreshResponse,
} from './types/auth';

export async function postToken(
  username: string,
  password: string,
): Promise<TokenResponse> {
  const body = tokenRequestSchema.parse({ username, password });
  const { data } = await apiClient.post<unknown>('/token', body);
  return tokenResponseSchema.parse(data);
}

export async function login(loginValue: string, password: string): Promise<LoginResponse> {
  const body = loginRequestSchema.parse({ login: loginValue, password });
  const { data } = await apiClient.post<unknown>('/login', body);
  const parsed = loginResponseSchema.parse(data);
  authStore.setAccessToken(parsed.token.accessKey);
  authStore.setRefreshKey(parsed.token.refreshKey);
  authStore.setAccountId(parsed.token.id);
  authStore.setAuthenticated(true);
  return parsed;
}

export async function refresh(refreshKey: string): Promise<RefreshResponse> {
  const body = refreshRequestSchema.parse({ refreshKey });
  const config = {
    skipAuth: true,
    ...(authStore.accountId != null && {
      headers: { 'X-Account-Id': String(authStore.accountId) },
    }),
  } as import('axios').AxiosRequestConfig & { skipAuth?: boolean };
  const { data } = await apiClient.post<unknown>('/refresh', body, config);
  const parsed = refreshResponseSchema.parse(data);
  authStore.setAccessToken(parsed.token.accessKey);
  authStore.setRefreshKey(parsed.token.refreshKey);
  authStore.setAccountId(parsed.token.id);
  return parsed;
}
