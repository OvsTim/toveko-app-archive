import { apiClient } from './client';
import { userInfoResponseSchema, type UserInfo } from './types/user';

export async function userInfo(): Promise<UserInfo> {
  const { data } = await apiClient.get<unknown>('/info');
  const parsed = userInfoResponseSchema.parse(data);
  return parsed.user;
}
