/** Composes ReviewCard (Figma 9855-46990) + ReviewCardButtons (Figma 9855-46975) with gap 4. */
import React from 'react';
import { View } from 'react-native';
import type { ReviewItem } from '@api/types/review';
import { ReviewCard } from '@components/ReviewCard';
import { ReviewCardButtons } from '@components/ReviewCardButtons';
import { styles } from './ReviewRow.styles';

export interface ReviewRowProps {
  review: ReviewItem;
  onAnswer?: () => void;
  onCopy?: () => void;
  onOpen?: () => void;
}

export function ReviewRow({ review, onAnswer, onCopy, onOpen }: ReviewRowProps) {
  return (
    <View style={styles.wrapper}>
      <ReviewCard review={review} />
      <ReviewCardButtons
        onToAuthor={onOpen}
        onToReview={onCopy}
        onAnswer={onAnswer}
      />
    </View>
  );
}
