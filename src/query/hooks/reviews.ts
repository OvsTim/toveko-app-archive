import { useQuery } from '@tanstack/react-query';
import { reviewsByChannel } from '@api';
import { authStore } from '@stores';
import { queryKeys } from '../keys';

export function useReviewsByChannel(channelId: number) {
  return useQuery({
    queryKey: queryKeys.reviews(channelId),
    queryFn: () => reviewsByChannel(channelId),
    enabled: authStore.isAuthenticated && channelId > 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
