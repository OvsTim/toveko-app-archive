import React, { useEffect, useRef } from 'react';
import { View, Pressable, Image, Animated, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { iconSearch, iconCircleUser } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelsHeader.styles';

export interface ChannelsHeaderProps {
  onSearchPress: () => void;
  onProfilePress: () => void;
  /** When false, only title + profile are shown (collapsed). When true, search row is visible (expanded). */
  showSearchRow?: boolean;
}

export function ChannelsHeader({
  onSearchPress,
  onProfilePress,
  showSearchRow = true,
}: ChannelsHeaderProps) {
  const insets = useSafeAreaInsets();
  const searchProgress = useRef(new Animated.Value(showSearchRow ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(searchProgress, {
      toValue: showSearchRow ? 1 : 0,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [showSearchRow, searchProgress]);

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
          disabled={!showSearchRow}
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
