import { useCallback, useMemo } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import type { ChannelItem, ChannelAccountItem, ChannelPlaceItem } from '@api/types/channel';
import { useChannelsList, useChannelAccounts, useChannelPlaces } from '@query';

export interface ChannelInfoController {
  channel: ChannelItem | null;
  accounts: ChannelAccountItem[];
  places: ChannelPlaceItem[];
  accountsLoading: boolean;
  placesLoading: boolean;
  channelLoading: boolean;
}

export function useChannelInfoController(channelId?: string): ChannelInfoController {
  const id = channelId != null ? parseInt(channelId, 10) : 0;
  const isValidId = id > 0;

  const { data: channels, isLoading: channelLoading, refetch: refetchChannels } = useChannelsList();
  const { data: accounts = [], isLoading: accountsLoading, refetch: refetchAccounts } = useChannelAccounts(id);
  const { data: places = [], isLoading: placesLoading, refetch: refetchPlaces } = useChannelPlaces(id);

  useFocusEffect(
    useCallback(() => {
      refetchChannels();
      refetchAccounts();
      refetchPlaces();
    }, [refetchChannels, refetchAccounts, refetchPlaces])
  );

  const channel = useMemo(() => {
    if (!channels || !isValidId) return null;
    return channels.find((c) => c.id === id) ?? null;
  }, [channels, id, isValidId]);

  return {
    channel: channel ?? null,
    accounts,
    places,
    accountsLoading,
    placesLoading,
    channelLoading,
  };
}
