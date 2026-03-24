/** Figma 9855-46990: review content card only (no buttons). */
import React, { useCallback, useMemo, useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import dayjs from 'dayjs';
import { spacing } from '../../types/theme';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import type { ReviewItem } from '@api/types/review';

dayjs.extend(customParseFormat);
import { Text } from '@components/Text';
import { styles } from './ReviewCard.styles';

export interface ReviewCardProps {
  review: ReviewItem;
}

const BACKEND_DATE_FORMAT = 'DD/MM/YYYY HH:mm';

function getContactLink(rawContact: string): string | null {
  const contact = rawContact.trim();
  if (!contact) return null;

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  if (isEmail) return `mailto:${contact}`;

  const hasAtSymbol = contact.includes('@');
  const isPhone = !hasAtSymbol && /^[0-9+\-()\s]+$/.test(contact);
  if (!isPhone) return null;

  const normalizedPhone = contact.replace(/[\s()-]/g, '');
  if (!normalizedPhone || !/[0-9]/.test(normalizedPhone)) return null;

  return `tel:${normalizedPhone}`;
}

function formatReviewDate(backendDate: string): { full: string; timeOnly: string } {
  const d = dayjs(backendDate, BACKEND_DATE_FORMAT);
  if (!backendDate || !d.isValid()) return { full: '—', timeOnly: '—' };
  return {
    full: d.format('DD.MM.YYYY HH:mm'),
    timeOnly: d.format('HH:mm'),
  };
}

export function ReviewCard({ review }: ReviewCardProps) {
  const [timeWidth, setTimeWidth] = useState(0);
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
  const contactValue = review.userUrl?.trim();
  const contactLink = useMemo(
    () => (contactValue ? getContactLink(contactValue) : null),
    [contactValue],
  );
  const handleContactPress = useCallback(() => {
    if (!contactLink) return;
    Linking.openURL(contactLink);
  }, [contactLink]);

  const textBlockMarginRight = dateTimeOnly ? timeWidth + spacing['2x'] : 0;

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={[styles.textBlock, textBlockMarginRight > 0 && { marginRight: textBlockMarginRight }]}>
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
            {review.providerSign === 'TO' && contactValue ? (
              <View style={styles.labelValueRow}>
                <Text style={styles.label}>Контакт:</Text>
                {contactLink ? (
                  <Pressable onPress={handleContactPress} accessibilityRole="link">
                    <Text style={styles.value} numberOfLines={1}>
                      {contactValue}
                    </Text>
                  </Pressable>
                ) : (
                  <Text style={styles.value} numberOfLines={1}>
                    {contactValue}
                  </Text>
                )}
              </View>
            ) : null}
          </View>
          {reviewBody ? (
            <Text style={styles.reviewBody} numberOfLines={4}>
              {reviewBody}
            </Text>
          ) : null}
        </View>
        {dateTimeOnly ? (
          <View style={styles.timeRow} onLayout={(e) => setTimeWidth(e.nativeEvent.layout.width)}>
            <Text style={styles.time}>{dateTimeOnly}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}
