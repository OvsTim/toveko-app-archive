import { apiClient } from './client';
import {
  channelsListResponseSchema,
  channelAccountsResponseSchema,
  channelPlacesResponseSchema,
  type ChannelItem,
  type ChannelAccountItem,
  type ChannelPlaceItem,
} from './types/channel';

export async function channelsList(): Promise<ChannelItem[]> {
  const { data } = await apiClient.get<unknown>('/channels');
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
