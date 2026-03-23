import { apiClient } from './client';
import {
  reviewsResponseSchema,
  type ReviewItem,
} from './types/review';

export async function reviewsByChannel(channelID: number): Promise<ReviewItem[]> {
  const { data } = await apiClient.get<unknown>(`/reviews/${channelID}`);
  const parsed = reviewsResponseSchema.parse(data);
  return parsed.reviews ?? [];
}
