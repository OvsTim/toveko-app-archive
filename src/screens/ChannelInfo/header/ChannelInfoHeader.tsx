/** Figma 9812 (default), 9860 (collapsed). Scroll-driven interpolation like Channels list search. */
import React, { useEffect, useState } from 'react';
import { View, Pressable, Image, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { Avatar, type AvatarVariant } from '@components/Avatar';
import type { ChannelItem } from '@api/types/channel';
import { getAvatarLetters } from '../../../utils/avatarLetters';
import { iconBack } from '@assets/icons';
import { spacing } from '../../../types/theme';
import { styles } from './ChannelInfoHeader.styles';

const EXPANDED_MAX_HEIGHT = 200;
const COLLAPSED_ROW_HEIGHT = 38;

type Props = {
  channel: ChannelItem | null;
  participantsCount: number;
  onBack: () => void;
  scrollY: Animated.Value;
  collapseRangePx: number;
  /** 'simple' = light (type 1), 'multi' = dark (type 2), 'reporting' = icon (type 3, same as list). */
  avatarVariant?: AvatarVariant;
  /** Type 2 = 18, type 1 & 3 = circle (omit). */
  avatarBorderRadius?: number;
};

export function ChannelInfoHeader({
  channel,
  participantsCount,
  onBack,
  scrollY,
  collapseRangePx,
  avatarVariant = 'multi',
  avatarBorderRadius,
}: Props) {
  const insets = useSafeAreaInsets();
  const letters = getAvatarLetters(channel?.name ?? '');
  const subtitle =
    participantsCount === 1
      ? '1 участник'
      : participantsCount >= 2 && participantsCount <= 4
        ? `${participantsCount} участника`
        : `${participantsCount} участников`;

  const progress = scrollY.interpolate({
    inputRange: [0, collapseRangePx],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const defaultOpacity = progress;
  const defaultMaxHeight = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, EXPANDED_MAX_HEIGHT],
  });
  const collapsedOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });
  const collapsedHeight = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [COLLAPSED_ROW_HEIGHT, 0],
  });
  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-4, 0],
  });

  const mid = collapseRangePx / 2;
  const [expandedActive, setExpandedActive] = useState(true);
  useEffect(() => {
    const ref = { current: true };
    const id = scrollY.addListener(({ value }) => {
      const wantExpanded = value < mid;
      if (wantExpanded !== ref.current) {
        ref.current = wantExpanded;
        setExpandedActive(wantExpanded);
      }
    });
    return () => scrollY.removeListener(id);
  }, [scrollY, mid]);

  const headerGray = '#F5F5F5';
  return (
    <View style={{ backgroundColor: headerGray }}>
      <View style={{ height: insets.top, backgroundColor: headerGray }} />
      <View style={[styles.container, { paddingTop: spacing['2x'] }]}>
      <Animated.View
        style={[
          styles.infoRow,
          {
            opacity: defaultOpacity,
            maxHeight: defaultMaxHeight,
            overflow: 'hidden',
            transform: [{ translateY }],
          },
        ]}
        pointerEvents={expandedActive ? 'auto' : 'none'}
      >
        <View style={styles.backButtonWrap}>
          <Pressable style={styles.backButton} onPress={onBack} accessibilityRole="button">
            <Image source={iconBack} style={styles.backImage} resizeMode="contain" />
          </Pressable>
        </View>
        <View style={styles.infoColumn}>
          <Avatar letters={letters} variant={avatarVariant ?? 'multi'} size={100} borderRadius={avatarBorderRadius} />
          <View style={styles.nameBlock}>
            <Text style={styles.name} numberOfLines={1}>
              {channel?.name ?? 'Загрузка...'}
            </Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </View>
      </Animated.View>

      {expandedActive && channel?.id != null && (
        <View style={[styles.idPosition, { top: 16 }]}>
          <Text style={styles.channelId}>ID: {channel.id}</Text>
        </View>
      )}

      <Animated.View
        style={[
          styles.collapsedRow,
          {
            opacity: collapsedOpacity,
            height: collapsedHeight,
            overflow: 'hidden',
          },
        ]}
        pointerEvents={!expandedActive ? 'auto' : 'none'}
      >
        <View style={styles.backButtonWrap}>
          <Pressable style={styles.backButton} onPress={onBack} accessibilityRole="button">
            <Image source={iconBack} style={styles.backImage} resizeMode="contain" />
          </Pressable>
        </View>
        <View style={styles.collapsedTitleBlock}>
          <Text style={styles.collapsedName} numberOfLines={1}>
            {channel?.name ?? 'Загрузка...'}
          </Text>
          <Text style={styles.collapsedSubtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
        <View style={styles.collapsedAvatarWrap}>
          <Avatar
            letters={letters}
            variant={avatarVariant ?? 'multi'}
            size={32}
            borderRadius={avatarBorderRadius}
          />
        </View>
      </Animated.View>
      </View>
    </View>
  );
}
