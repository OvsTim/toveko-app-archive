import { z } from 'zod';

export const reviewItemSchema = z.object({
  reviewID: z.number(),
  time_created_raw: z.number(),
  timezone: z.string(),
  providerSign: z.string(),
  providerName: z.string(),
  locationName: z.string(),
  locationAddress: z.string(),
  userName: z.string().nullable().optional(),
  userUrl: z.string(),
  reviewBody: z.string(),
  reviewUrl: z.string(),
  answerId: z.string(),
  placeId: z.string(),
  providerIdReview: z.string(),
  telegramID: z.string(),
  accountID: z.number(),
  clientID: z.number(),
  ownerId: z.number(),
  rating: z.number(),
  telegramSendRatingPack: z.number(),
  isTeam: z.boolean(),
  id_location: z.number(),
  channels_settings_id: z.number(),
  id_channel: z.number(),
  id_place: z.number(),
  createdAt: z.string(),
  ratingView: z.string(),
  message: z.string(),
  answerUrl: z.string(),
});
export type ReviewItem = z.infer<typeof reviewItemSchema>;

export const reviewsResponseSchema = z.object({
  reviews: z.array(reviewItemSchema).optional(),
});
export type ReviewsResponse = z.infer<typeof reviewsResponseSchema>;

export type ReviewsSeenBody = {
  reviewID: number;
  timeCreated: number;
};
