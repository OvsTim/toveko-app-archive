import { apiClient } from './client';
import {
  channelsListResponseSchema,
  channelAccountsResponseSchema,
  channelPlacesResponseSchema,
  type ChannelItem,
  type ChannelAccountItem,
  type ChannelPlaceItem,
} from './types/channel';

/** `__DEV__` only — set to `true` to preview empty Channels UI without calling the API. */
const MOCK_EMPTY_CHANNELS_LIST = __DEV__ && false;

export async function channelsList(): Promise<ChannelItem[]> {
  if (MOCK_EMPTY_CHANNELS_LIST) {
    return [];
  }

  const { data } = await apiClient.get<unknown>('/channels', {
    _allowSingleRefreshOn500: true,
  });
  const parsed = channelsListResponseSchema.parse(data);
  return parsed.result;
}

export async function channelAccounts(channelID: number): Promise<ChannelAccountItem[]> {
  const { data } = await apiClient.get<unknown>(`/channel/${channelID}/accounts`);
  const parsed = channelAccountsResponseSchema.parse(data);
  return parsed.result;
}

export async function channelPlaces(channelID: number): Promise<ChannelPlaceItem[]> {
  const { data } = await apiClient.get<unknown>(`/channel/${channelID}/places`);
  const parsed = channelPlacesResponseSchema.parse(data);
  return parsed.result;
}
