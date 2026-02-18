import React from 'react';
import { View, Pressable, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button } from '@components';
import { spacing } from '../../types/theme';
import { useProfileController } from './useProfileController';
import { styles } from './ProfileScreen.styles';

const LABEL_LOGIN = 'Логин';
const LABEL_ACCOUNT_ID = 'ID аккаунта';
const LABEL_CLIENT_ID = 'ID клиента';
const BUTTON_LOGOUT = 'Выйти';
const MODAL_TITLE = 'Выйти из аккаунта?';
const MODAL_BODY =
  'После выхода вы не будете получать уведомления о новых отзывах.';
const MODAL_CANCEL = 'Отменить';
const MODAL_CONFIRM = 'Подтвердить';

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text variant="body" style={styles.rowLabel}>
        {label}
      </Text>
      <Text variant="body" style={styles.rowValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const c = useProfileController();

  return (
    <View style={styles.container}>
      <View style={[styles.content, { paddingTop: spacing['2x'] }]}>
        <ProfileRow label={LABEL_LOGIN} value={c.profile.login} />
        <View style={styles.divider} />
        <ProfileRow label={LABEL_ACCOUNT_ID} value={c.profile.accountId} />
        <View style={styles.divider} />
        <ProfileRow label={LABEL_CLIENT_ID} value={c.profile.clientId} />
        <View style={styles.divider} />
      </View>
      <View style={[styles.logoutWrap, { paddingBottom: insets.bottom + spacing['6x'] }]}>
        <Button
          title={BUTTON_LOGOUT}
          variant="outline"
          fullWidth
          onPress={c.onLogoutPress}
          containerStyle={styles.logoutButton}
          titleStyle={styles.logoutButtonText}
        />
      </View>

      <Modal
        navigationBarTranslucent
        statusBarTranslucent
        visible={c.isLogoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={c.hideLogoutModal}
      >
        <Pressable style={styles.modalBackdrop} onPress={c.hideLogoutModal}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Text variant="title" style={styles.modalTitle}>
              {MODAL_TITLE}
            </Text>
            <Text variant="body" style={styles.modalBody}>
              {MODAL_BODY}
            </Text>
            <View style={styles.modalButtons}>
              <Button
                title={MODAL_CANCEL}
                variant="outline"
                onPress={c.hideLogoutModal}
                containerStyle={styles.modalButtonCancel}
              />
              <Button
                title={MODAL_CONFIRM}
                variant="primary"
                onPress={c.confirmLogout}
                containerStyle={styles.modalButtonConfirm}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
