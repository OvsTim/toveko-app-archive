import { useQuery } from '@tanstack/react-query';
import { reviewsByChannel } from '@api';
import { queryKeys } from '../keys';

export function useReviewsByChannel(channelId: number) {
  return useQuery({
    queryKey: queryKeys.reviews(channelId),
    queryFn: () => reviewsByChannel(channelId),
    enabled: channelId > 0,
  });
}
