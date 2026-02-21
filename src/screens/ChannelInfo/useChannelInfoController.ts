import { useMemo } from 'react';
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

  const { data: channels, isLoading: channelLoading } = useChannelsList();
  const { data: accounts = [], isLoading: accountsLoading } = useChannelAccounts(id);
  const { data: places = [], isLoading: placesLoading } = useChannelPlaces(id);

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
