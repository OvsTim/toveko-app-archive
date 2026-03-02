import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postToken, login, refresh } from '@api';
import { resetRootToChannels } from '@navigation';
import { queryKeys } from '../keys';

export function usePostToken() {
  return useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      postToken(username, password),
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ login: loginValue, password }: { login: string; password: string }) =>
      login(loginValue, password),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.info });
      setTimeout(() => resetRootToChannels(), 0);
    },
  });
}

export function useRefresh() {
  return useMutation({
    mutationFn: (refreshKey: string) => refresh(refreshKey),
  });
}
