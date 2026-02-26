/** Figma 9855-46990: review content card only (no buttons). */
import React from 'react';
import { View } from 'react-native';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import type { ReviewItem } from '@api/types/review';

dayjs.extend(customParseFormat);
import { Text } from '@components/Text';
import { styles } from './ReviewCard.styles';

export interface ReviewCardProps {
  review: ReviewItem;
}

const BACKEND_DATE_FORMAT = 'DD/MM/YYYY HH:mm';

function formatReviewDate(backendDate: string): { full: string; timeOnly: string } {
  const d = dayjs(backendDate, BACKEND_DATE_FORMAT);
  if (!backendDate || !d.isValid()) return { full: '—', timeOnly: '—' };
  return {
    full: d.format('DD.MM.YYYY HH:mm'),
    timeOnly: d.format('HH:mm'),
  };
}

export function ReviewCard({ review }: ReviewCardProps) {
  const authorName = review.userName?.trim();
  const placeText = [review.locationName, review.locationAddress].filter(Boolean).join(', ');
  const { full: dateFull, timeOnly: dateTimeOnly } = formatReviewDate(review.createdAt);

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
              {review.providerName}, {dateFull}
            </Text>
          </View>
        </View>
        <View style={styles.info}>
          {placeText ? (
            <Text style={styles.place} numberOfLines={2}>
              {placeText}
            </Text>
          ) : null}
          {authorName ? (
            <View style={styles.labelValueRow}>
              <Text style={styles.label}>Автор:</Text>
              <Text style={styles.value} numberOfLines={1}>
                {authorName}
              </Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.reviewBody} numberOfLines={4}>
          {review.reviewBody}
        </Text>
        <View style={styles.timeRow}>
          <Text style={styles.time}>{dateTimeOnly}</Text>
        </View>
      </View>
    </View>
  );
}
