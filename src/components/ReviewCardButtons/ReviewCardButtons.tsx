/** Figma 9855-46975: Button Set – К автору, К отзыву, Ответить. First row: two buttons; second row: one full-width. */
/** On К автору / К отзыву: confirm modals per Figma 9855-47497, 9905-40582. */
import React, { useState, useCallback } from 'react';
import { View, Pressable, Text, Modal, Image, Linking, useWindowDimensions } from 'react-native';
import { iconArrowUpRight } from '@assets/icons';
import { styles } from './ReviewCardButtons.styles';

export type ReviewConfirmModalKind = 'toAuthor' | 'toReview' | null;

export interface ReportUrls {
  userUrl?: string | null;
  reviewUrl?: string | null;
  answerUrl?: string | null;
}

export interface ReviewCardButtonsProps {
  report: ReportUrls;
}

function hasUrl(url: string | null | undefined): boolean {
  return url != null && String(url).trim() !== '';
}

const CONFIRM_TITLES: Record<NonNullable<ReviewConfirmModalKind>, string> = {
  toAuthor: 'Перейти к автору?',
  toReview: 'Перейти к отзыву?',
};

const MODAL_CARD_WIDTH_RATIO = 0.9;

export function ReviewCardButtons({ report }: ReviewCardButtonsProps) {
  const { width } = useWindowDimensions();
  const [confirmModal, setConfirmModal] = useState<ReviewConfirmModalKind>(null);
  const modalCardWidth = width * MODAL_CARD_WIDTH_RATIO;

  const showToAuthor = hasUrl(report.userUrl);
  const showToReview = hasUrl(report.reviewUrl);
  const showAnswer = hasUrl(report.answerUrl);

  const openToAuthorModal = useCallback(() => setConfirmModal('toAuthor'), []);
  const openToReviewModal = useCallback(() => setConfirmModal('toReview'), []);
  const closeModal = useCallback(() => setConfirmModal(null), []);

  const handleConfirm = useCallback(() => {
    if (confirmModal === 'toAuthor' && report.userUrl) {
      Linking.openURL(report.userUrl);
    } else if (confirmModal === 'toReview' && report.reviewUrl) {
      Linking.openURL(report.reviewUrl);
    }
    setConfirmModal(null);
  }, [confirmModal, report.userUrl, report.reviewUrl]);

  const handleAnswer = useCallback(() => {
    if (report.answerUrl) Linking.openURL(report.answerUrl!);
  }, [report.answerUrl]);

  const modalVisible = confirmModal != null;
  const modalTitle = confirmModal != null ? CONFIRM_TITLES[confirmModal] : '';

  return (
    <>
      <View style={styles.container}>
        <View style={styles.row}>
          {showToAuthor && (
            <Pressable style={styles.button} onPress={openToAuthorModal} accessibilityRole="button">
              <Text style={styles.buttonText}>К автору</Text>
              <Image source={iconArrowUpRight} style={styles.buttonArrow} resizeMode="contain" />
            </Pressable>
          )}
          {showToReview && (
            <Pressable style={styles.button} onPress={openToReviewModal} accessibilityRole="button">
              <Text style={styles.buttonText}>К отзыву</Text>
              <Image source={iconArrowUpRight} style={styles.buttonArrow} resizeMode="contain" />
            </Pressable>
          )}
        </View>
        {showAnswer && (
          <Pressable style={styles.buttonFull} onPress={handleAnswer} accessibilityRole="button">
            <Text style={styles.buttonText}>Ответить</Text>
            <Image source={iconArrowUpRight} style={styles.buttonArrow} resizeMode="contain" />
          </Pressable>
        )}
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
        statusBarTranslucent
      >
        <Pressable style={styles.modalBackdrop} onPress={closeModal}>
          <Pressable
            style={[styles.modalCard, { width: modalCardWidth, maxWidth: modalCardWidth }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalContent}>
              <View style={styles.modalTitleWrap}>
                <Text style={styles.modalTitle}>{modalTitle}</Text>
              </View>
              <View style={styles.modalButtons}>
                <Pressable
                  style={[styles.modalButton, styles.modalButtonSecondary]}
                  onPress={closeModal}
                  accessibilityRole="button"
                  accessibilityLabel="Нет"
                >
                  <Text style={styles.modalButtonTextSecondary}>Нет</Text>
                </Pressable>
                <Pressable
                  style={[styles.modalButton, styles.modalButtonPrimary]}
                  onPress={handleConfirm}
                  accessibilityRole="button"
                  accessibilityLabel="Да"
                >
                  <Text style={styles.modalButtonTextPrimary}>Да</Text>
                </Pressable>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
