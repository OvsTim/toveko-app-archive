import { apiClient } from './client';
import {
  reviewsResponseSchema,
  type ReviewItem,
  type ReviewsSeenBody,
} from './types/review';

export async function reviewsByChannel(channelID: number): Promise<ReviewItem[]> {
  const { data } = await apiClient.get<unknown>(`/reviews/${channelID}`);
  const parsed = reviewsResponseSchema.parse(data);
  return parsed.reviews ?? [];
}

export async function reviewsMarkSeen(channelID: number, body: ReviewsSeenBody): Promise<void> {
  await apiClient.post(`/reviews/${channelID}/seen`, body);
}
