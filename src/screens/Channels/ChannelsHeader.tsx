import React from 'react';
import { View, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { iconSearch, iconCircleUser } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelsHeader.styles';

export interface ChannelsHeaderProps {
  onSearchPress: () => void;
  onProfilePress: () => void;
}

export function ChannelsHeader({ onSearchPress, onProfilePress }: ChannelsHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing['3x'] }]}>
      <View style={styles.headerRow}>
        <View style={styles.titleSpacer} />
        <View style={styles.title}>
          <Text variant="heading" style={styles.pageTitle}>
            Каналы
          </Text>
        </View>
        <Pressable style={styles.profileButton} onPress={onProfilePress}>
          <Image
            source={iconCircleUser}
            style={styles.profileIcon}
            resizeMode="contain"
          />
        </Pressable>
      </View>
      <Pressable style={styles.searchRow} onPress={onSearchPress} accessibilityRole="button">
        <View style={styles.searchInputWrap}>
          <Image
            source={iconSearch}
            style={styles.searchIcon}
            resizeMode="contain"
          />
          <Text style={styles.searchPlaceholder}>Поиск по названию</Text>
        </View>
      </Pressable>
    </View>
  );
}
