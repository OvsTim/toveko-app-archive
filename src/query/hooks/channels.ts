import { useQuery } from '@tanstack/react-query';
import { channelsList, channelAccounts, channelPlaces } from '@api';
import { queryKeys } from '../keys';

export function useChannelsList() {
  return useQuery({
    queryKey: queryKeys.channels.all,
    queryFn: channelsList,
  });
}

export function useChannelAccounts(channelId: number) {
  return useQuery({
    queryKey: queryKeys.channels.accounts(channelId),
    queryFn: () => channelAccounts(channelId),
    enabled: channelId > 0,
  });
}

export function useChannelPlaces(channelId: number) {
  return useQuery({
    queryKey: queryKeys.channels.places(channelId),
    queryFn: () => channelPlaces(channelId),
    enabled: channelId > 0,
  });
}
