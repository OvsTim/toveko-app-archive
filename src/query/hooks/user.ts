import { useQuery } from '@tanstack/react-query';
import { userInfo } from '@api';
import { authStore } from '@stores';
import { queryKeys } from '../keys';

export function useUserInfo() {
  return useQuery({
    queryKey: queryKeys.user.info,
    queryFn: userInfo,
    enabled: authStore.accessToken != null,
  });
}
