import React from 'react';
import { View, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@components/Text';
import { iconBack } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './DeleteAccountHeader.styles';

const TITLE = 'Удаление аккаунта';

export function DeleteAccountHeader() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing['3x'] }]}>
      <View style={styles.headerRow}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Назад"
        >
          <Image source={iconBack} style={styles.backButton} resizeMode="contain" />
        </Pressable>
        <View style={styles.titleWrap}>
          <Text variant="heading" style={styles.pageTitle}>
            {TITLE}
          </Text>
        </View>
        <View style={styles.spacer} />
      </View>
    </View>
  );
}
