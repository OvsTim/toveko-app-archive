/** Figma 9812 (default), 9860 (collapsed). */
import React, { useEffect, useRef } from 'react';
import { View, Pressable, Image, Animated, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { Avatar, type AvatarVariant } from '@components/Avatar';
import type { ChannelItem } from '@api/types/channel';
import type { HeaderState } from '../scroll/ChannelInfoScrollContext';
import { getAvatarLetters } from '../../../utils/avatarLetters';
import { iconBack } from '@assets/icons';
import { spacing } from '../../../types/theme';
import { styles } from './ChannelInfoHeader.styles';

const ANIM_DURATION_MS = 220;
const DEFAULT_MAX_HEIGHT = 200;
const COLLAPSED_ROW_HEIGHT = 44;

type Props = {
  channel: ChannelItem | null;
  participantsCount: number;
  onBack: () => void;
  headerState: HeaderState;
  /** 'simple' = light (type 1), 'multi' = dark (type 2), 'reporting' = icon (type 3, same as list). */
  avatarVariant?: AvatarVariant;
  /** Type 2 = 18, type 1 & 3 = circle (omit). */
  avatarBorderRadius?: number;
};

export function ChannelInfoHeader({
  channel,
  participantsCount,
  onBack,
  headerState,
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

  const progress = useRef(new Animated.Value(headerState === 'collapsed' ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: headerState === 'collapsed' ? 1 : 0,
      duration: ANIM_DURATION_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [headerState, progress]);

  const defaultOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });
  const defaultMaxHeight = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [DEFAULT_MAX_HEIGHT, 0],
  });
  const collapsedOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });
  const collapsedHeight = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, COLLAPSED_ROW_HEIGHT],
  });

  const isCollapsed = headerState === 'collapsed';
  const showDefaultBack = headerState === 'default';

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing['3x'] }]}>
      {/* Default (9812): back + 100px avatar + name + subtitle */}
      <Animated.View
        style={[
          styles.infoRow,
          {
            opacity: defaultOpacity,
            maxHeight: defaultMaxHeight,
            overflow: 'hidden',
          },
        ]}
        pointerEvents={showDefaultBack ? 'auto' : 'none'}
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

      {showDefaultBack && channel?.id != null && (
        <View style={[styles.idPosition, { top: insets.top + 16 }]}>
          <Text style={styles.channelId}>ID: {channel.id}</Text>
        </View>
      )}

      {/* Collapsed (9860): compact row */}
      <Animated.View
        style={[
          styles.collapsedRow,
          {
            opacity: collapsedOpacity,
            height: collapsedHeight,
            overflow: 'hidden',
          },
        ]}
        pointerEvents={isCollapsed ? 'auto' : 'none'}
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
        <View style={styles.collapsedAvatarSpacer} />
      </Animated.View>
    </View>
  );
}
