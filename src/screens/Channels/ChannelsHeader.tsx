import React from 'react';
import { View, Pressable, Image, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { iconSearch, iconCircleUser } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelsHeader.styles';

export interface ChannelsHeaderProps {
  onSearchPress: () => void;
  onProfilePress: () => void;
  /** Scroll position (y) from the list; header collapse is driven by this for smooth sync with scroll. */
  scrollY: Animated.Value;
  /** Scroll distance (px) over which the header goes from expanded (1) to collapsed (0). */
  collapseRangePx: number;
  /** Whether the search row is considered expanded (e.g. for tap target). */
  searchRowExpanded: boolean;
}

export function ChannelsHeader({
  onSearchPress,
  onProfilePress,
  scrollY,
  collapseRangePx,
  searchRowExpanded,
}: ChannelsHeaderProps) {
  const insets = useSafeAreaInsets();
  const searchProgress = scrollY.interpolate({
    inputRange: [0, collapseRangePx],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const animatedSearchStyle = {
    height: searchProgress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 36],
    }),
    marginTop: searchProgress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, spacing['3x']],
    }),
    opacity: searchProgress,
    transform: [
      {
        translateY: searchProgress.interpolate({
          inputRange: [0, 1],
          outputRange: [-6, 0],
        }),
      },
    ],
  };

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
      <Animated.View style={[styles.searchAnimatedWrap, animatedSearchStyle]}>
        <Pressable
          style={styles.searchRow}
          onPress={onSearchPress}
          accessibilityRole="button"
          disabled={!searchRowExpanded}
        >
          <View style={styles.searchInputWrap}>
            <Image
              source={iconSearch}
              style={styles.searchIcon}
              resizeMode="contain"
            />
            <Text style={styles.searchPlaceholder}>Поиск по названию</Text>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}
