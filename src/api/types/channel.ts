import { z } from 'zod';

function channelListResultToArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export const channelItemSchema = z.object({
  id: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  name: z.string(),
  description: z.string(),
  logo: z.string(),
  active: z.boolean(),
  channelType: z.number(),
  unreadCount: z.number(),
  lastSeenTimeCreated: z.number(),
  lastSeenReviewID: z.number(),
});
export type ChannelItem = z.infer<typeof channelItemSchema>;

export const channelsListResponseSchema = z.object({
  result: z.preprocess(channelListResultToArray, z.array(channelItemSchema)),
});
export type ChannelsListResponse = z.infer<typeof channelsListResponseSchema>;

export const channelAccountItemSchema = z.object({
  id: z.number(),
  login: z.string(),
  name: z.string(),
  email: z.string(),
  idClient: z.number(),
});
export type ChannelAccountItem = z.infer<typeof channelAccountItemSchema>;

export const channelAccountsResponseSchema = z.object({
  result: z.array(channelAccountItemSchema),
});
export type ChannelAccountsResponse = z.infer<typeof channelAccountsResponseSchema>;

export const channelPlaceItemSchema = z.object({
  id: z.number(),
  nameClient: z.string(),
  address: z.string(),
  nameReal: z.string(),
});
export type ChannelPlaceItem = z.infer<typeof channelPlaceItemSchema>;

export const channelPlacesResponseSchema = z.object({
  result: z.array(channelPlaceItemSchema),
});
export type ChannelPlacesResponse = z.infer<typeof channelPlacesResponseSchema>;
