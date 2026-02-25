/** Figma 9855-46990: review content card only (no buttons). */
import React from 'react';
import { View } from 'react-native';
import type { ReviewItem } from '@api/types/review';
import { Text } from '@components/Text';
import { styles } from './ReviewCard.styles';

export interface ReviewCardProps {
  review: ReviewItem;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const authorName = review.userName?.trim() || '—';
  const placeText = [review.locationName, review.locationAddress].filter(Boolean).join(', ');

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.top}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {review.locationName || '—'}
            </Text>
            <Text style={styles.rating}>{review.ratingView || String(review.rating)}</Text>
          </View>
          <View style={styles.sourceDateRow}>
            <Text style={styles.sourceDateText} numberOfLines={1}>
              {review.providerName}, {review.createdAt}
            </Text>
          </View>
        </View>
        <View style={styles.info}>
          {placeText ? (
            <Text style={styles.place} numberOfLines={2}>
              {placeText}
            </Text>
          ) : null}
          <View style={styles.labelValueRow}>
            <Text style={styles.label}>Автор:</Text>
            <Text style={styles.value} numberOfLines={1}>
              {authorName}
            </Text>
          </View>
        </View>
        <Text style={styles.reviewBody} numberOfLines={4}>
          {review.reviewBody}
        </Text>
        <View style={styles.timeRow}>
          <Text style={styles.time}>{review.createdAt}</Text>
        </View>
      </View>
    </View>
  );
}
