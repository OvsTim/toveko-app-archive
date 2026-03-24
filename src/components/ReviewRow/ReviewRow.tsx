/** Composes ReviewCard (Figma 9855-46990) + ReviewCardButtons (Figma 9855-46975) with gap 4. Share icon outside card, bottom-right. */
import React, { useCallback } from 'react';
import { View, Pressable, Image, Share } from 'react-native';
import type { ReviewItem } from '@api/types/review';
import { ReviewCard } from '@components/ReviewCard';
import { ReviewCardButtons } from '@components/ReviewCardButtons';
import { iconShare } from '@assets/icons';
import { styles } from './ReviewRow.styles';

export interface ReviewRowProps {
  review: ReviewItem;
}

export function ReviewRow({ review }: ReviewRowProps) {
  const handleShare = useCallback(() => {
    const message = (review.message ?? '')
      .replace(/<[^>]*>/g, '')
      .trim();
    Share.share({ message: message || JSON.stringify(review) });
  }, [review]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.cardRow}>
        <View style={styles.cardWrap}>
          <ReviewCard review={review} />
        </View>
        <Pressable
          style={styles.shareTouchable}
          onPress={handleShare}
          accessibilityRole="button"
          accessibilityLabel="Поделиться"
        >
          <Image source={iconShare} style={styles.shareIcon} resizeMode="contain" />
        </Pressable>
      </View>
      <View style={styles.buttonsRow}>
        <View style={styles.buttonsWrap}>
          <ReviewCardButtons
            report={{
              userUrl: review.userUrl,
              reviewUrl: review.reviewUrl,
              answerUrl: review.answerUrl,
              providerSign: review.providerSign,
            }}
          />
        </View>
        <View style={styles.shareSpacer} />
      </View>
    </View>
  );
}
