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
  const placeFirstSpace = placeText.indexOf(' ');
  const placeTitlePart = placeFirstSpace < 0 ? placeText : placeText.slice(0, placeFirstSpace);
  const placeRestPart = placeFirstSpace < 0 ? '' : placeText.slice(placeFirstSpace + 1);
  const { full: dateFull, timeOnly: dateTimeOnly } = formatReviewDate(review.createdAt);
  const locationName = review.locationName?.trim();
  const ratingText =
    review.ratingView?.trim() ?? (review.rating != null ? String(review.rating) : null);
  const providerName = review.providerName?.trim();
  const sourceDateText = [providerName, dateFull].filter(Boolean).join(', ');
  const reviewBody = review.reviewBody?.trim();

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.top}>
          <View style={styles.titleRow}>
            {locationName ? (
              <Text style={styles.title} numberOfLines={1}>
                {locationName}
              </Text>
            ) : null}
            {ratingText ? (
              <Text style={styles.rating}>{ratingText}</Text>
            ) : null}
          </View>
          {sourceDateText ? (
            <View style={styles.sourceDateRow}>
              <Text style={styles.sourceDateText} numberOfLines={1}>
                {providerName ? (
                  <>
                    <Text style={styles.sourceDateProvider}>{providerName}</Text>
                    {dateFull ? <Text style={styles.sourceDateText}>{`, ${dateFull}`}</Text> : null}
                  </>
                ) : (
                  dateFull
                )}
              </Text>
            </View>
          ) : null}
        </View>
        <View style={styles.info}>
          {placeText ? (
            <Text style={styles.place} numberOfLines={2}>
              <Text style={styles.placeTitle}>{placeTitlePart}</Text>
              {placeRestPart ? <Text style={styles.place}>{` ${placeRestPart}`}</Text> : null}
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
        {reviewBody ? (
          <Text style={styles.reviewBody} numberOfLines={4}>
            {reviewBody}
          </Text>
        ) : null}
        {dateTimeOnly ? (
          <View style={styles.timeRow}>
            <Text style={styles.time}>{dateTimeOnly}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}
