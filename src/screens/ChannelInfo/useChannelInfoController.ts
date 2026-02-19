import { useMemo } from 'react';
import type { ChannelItem, ChannelAccountItem, ChannelPlaceItem } from '@api/types/channel';
import {
  MOCK_CHANNEL_INFO,
  MOCK_CHANNEL_ACCOUNTS,
  MOCK_CHANNEL_PLACES,
} from './mockChannelInfo';

export interface ChannelInfoController {
  channel: ChannelItem;
  accounts: ChannelAccountItem[];
  places: ChannelPlaceItem[];
}

export function useChannelInfoController(_channelId?: string): ChannelInfoController {
  const channel = useMemo(() => MOCK_CHANNEL_INFO, []);
  const accounts = useMemo(() => MOCK_CHANNEL_ACCOUNTS, []);
  const places = useMemo(() => MOCK_CHANNEL_PLACES, []);

  return {
    channel,
    accounts,
    places,
  };
}
