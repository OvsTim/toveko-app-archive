import React from 'react';
import { View, Pressable, Modal, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button } from '@components';
import { useDeleteAccountController } from './useDeleteAccountController';
import { styles } from './DeleteAccountScreen.styles';
import { spacing } from '../../types/theme';

const INFO_TITLE = 'Удаление аккаунта — это необратимое действие.';
const INFO_LEAD = 'При удалении:';
const INFO_BULLETS = [
  'Все ваши уведомления исчезнут навсегда',
  'Доступ к приложению заблокируется',
  'Данные не подлежат восстановлению',
];
const INFO_FOOTER = 'После удаления придётся регистрироваться заново.';
const DELETE_BUTTON_TITLE = 'Удалить аккаунт';
const MODAL_TITLE = 'Вы действительно хотите удалить аккаунт?';
const MODAL_YES = 'Да';
const MODAL_NO = 'Нет';

export function DeleteAccountScreen() {
  const c = useDeleteAccountController();
  const insets = useSafeAreaInsets();
  const safeBottomInset = Platform.OS === 'android' ? Math.max(insets.bottom, spacing['6x']) : insets.bottom;

  return (
    <View style={styles.container}>
      <View style={[styles.content, { paddingBottom: safeBottomInset + spacing['10x'] }]}>
        <View style={styles.textWrap}>
          <Text variant="body" style={styles.bodyText}>
            {INFO_TITLE}
          </Text>
          <View style={styles.middleBlock}>
            <Text variant="body" style={styles.bodyText}>
              {INFO_LEAD}
            </Text>
            <View style={styles.bulletList}>
              {INFO_BULLETS.map(item => (
                <View key={item} style={styles.bulletRow}>
                  <Text variant="body" style={[styles.bodyText, styles.bulletDot]}>
                    {' • '}
                  </Text>
                  <Text variant="body" style={[styles.bodyText, styles.bulletText]}>
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <Text variant="body" style={styles.bodyText}>
            {INFO_FOOTER}
          </Text>
        </View>

        <Button
          title={DELETE_BUTTON_TITLE}
          variant="outline"
          fullWidth
          onPress={c.onDeleteAccountPress}
          containerStyle={styles.deleteButton}
          titleStyle={styles.deleteButtonText}
        />
      </View>

      <Modal
        navigationBarTranslucent
        statusBarTranslucent
        visible={c.isConfirmModalVisible}
        transparent
        animationType="fade"
        onRequestClose={c.onCancelConfirm}
      >
        <Pressable style={styles.modalBackdrop} onPress={c.onCancelConfirm}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Text variant="title" style={styles.modalTitle}>
              {MODAL_TITLE}
            </Text>
            <View style={styles.modalButtons}>
              <Button
                title={MODAL_YES}
                variant="outline"
                onPress={c.onConfirmDelete}
                containerStyle={styles.modalYesButton}
                titleStyle={styles.modalYesButtonText}
              />
              <Button
                title={MODAL_NO}
                variant="primary"
                onPress={c.onCancelConfirm}
                containerStyle={styles.modalNoButton}
                titleStyle={styles.modalNoButtonText}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
