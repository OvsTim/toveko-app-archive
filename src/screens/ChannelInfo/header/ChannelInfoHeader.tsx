/**
 * Header for Channel Info screen.
 *
 * Three-column row (matches Figma layout_VO1LTU):
 *   ┌── left (flex:1) ──┬─── center (flex:1) ───┬── right (flex:1) ──┐
 *   │  ← back button    │  avatar + name (anim)  │  ID: N (anim)      │
 *   └───────────────────┴───────────────────────┴────────────────────┘
 *
 * All three columns start at the same Y (alignItems: flex-start), so the
 * avatar top is flush with the back button top — matching Figma exactly.
 *
 * The center column's expandable content uses Reanimated useAnimatedStyle
 * (height + opacity), which runs on the UI thread, eliminating the JS-bridge
 * layout lag that previously caused the "jumpy" scroll.
 *
 * The collapsed channel title is absolutely positioned inside the center column
 * (top: 0, height: 32) and cross-fades with the expanded content.
 */
import React, { useCallback } from 'react';
import { View, Pressable, Image, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  useSharedValue,
} from 'react-native-reanimated';
import { Text } from '@components/Text';
import type { ChannelItem } from '@api/types/channel';
import { iconBack } from '@assets/icons';
import { spacing } from '../../../types/theme';
import { useChannelInfoScroll } from '../scroll/ChannelInfoScrollContext';
import { LOCK_EXPANDED_MIN, LOCK_EXPANDED_MAX } from '../scroll/channelInfoScrollConstants';
import { ChannelInfoExpandedContent } from './ChannelInfoExpandedContent';
import { styles } from './ChannelInfoHeader.styles';

// Title fades in over the last 40 % of the collapse range.
const TITLE_FADE_START_RATIO = 0.6;

type Props = {
  channel: ChannelItem | null;
  participantsCount: number;
  onBack: () => void;
};

export function ChannelInfoHeader({ channel, participantsCount, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const { scrollY, activeTabItemCount, setExpandedHeaderHeight } = useChannelInfoScroll();
  const { width: windowWidth } = useWindowDimensions();
  const titleMinWidth = windowWidth * 0.7;

  const expandedHeightSV = useSharedValue(0);

  const handleHeightMeasured = useCallback(
    (h: number) => {
      expandedHeightSV.value = h;
      setExpandedHeaderHeight(h);
    },
    [expandedHeightSV, setExpandedHeaderHeight],
  );

  const subtitle =
    participantsCount === 1
      ? '1 участник'
      : participantsCount >= 2 && participantsCount <= 4
        ? `${participantsCount} участника`
        : `${participantsCount} участников`;

  // Expanded section height + opacity.
  const expandedStyle = useAnimatedStyle(() => {
    const h = expandedHeightSV.value;
    if (h === 0) return { opacity: 0 };
    const count = activeTabItemCount.value;
    const locked = count >= LOCK_EXPANDED_MIN && count <= LOCK_EXPANDED_MAX;
    if (locked) return { height: h, opacity: 1, overflow: 'hidden' as const };
    return {
      height: interpolate(scrollY.value, [0, h], [h, 0], Extrapolation.CLAMP),
      opacity: interpolate(scrollY.value, [0, h * TITLE_FADE_START_RATIO], [1, 0], Extrapolation.CLAMP),
      overflow: 'hidden' as const,
    };
  });

  // Collapsed title: fades in as expanded section scrolls away.
  const titleStyle = useAnimatedStyle(() => {
    const h = expandedHeightSV.value;
    if (h === 0) return { opacity: 0 };
    const count = activeTabItemCount.value;
    const locked = count >= LOCK_EXPANDED_MIN && count <= LOCK_EXPANDED_MAX;
    if (locked) return { opacity: 0 };
    return {
      opacity: interpolate(
        scrollY.value,
        [h * TITLE_FADE_START_RATIO, h],
        [0, 1],
        Extrapolation.CLAMP,
      ),
    };
  });

  // ID: visible when expanded, gone when collapsed.
  const idStyle = useAnimatedStyle(() => {
    const h = expandedHeightSV.value;
    if (h === 0) return { opacity: 0 };
    const count = activeTabItemCount.value;
    const locked = count >= LOCK_EXPANDED_MIN && count <= LOCK_EXPANDED_MAX;
    if (locked) return { opacity: 1 };
    return {
      opacity: interpolate(
        scrollY.value,
        [0, h * TITLE_FADE_START_RATIO],
        [1, 0],
        Extrapolation.CLAMP,
      ),
    };
  });

  const headerGray = '#F5F5F5';

  return (
    <View style={{ backgroundColor: headerGray }}>
      <View style={{ height: insets.top, backgroundColor: headerGray }} />
      {/* paddingTop: 12px — Figma outer-frame gap between status bar and info row */}
      <View style={[styles.container, { paddingTop: spacing['3x'] }]}>
        {/* Three-column row — all columns align to the top */}
        <View style={styles.infoRow}>

          {/* Left: back button */}
          <View style={styles.leftColumn}>
            <Pressable style={styles.backButton} onPress={onBack} accessibilityRole="button">
              <Image source={iconBack} style={styles.backImage} resizeMode="contain" />
            </Pressable>
          </View>

          {/* Center: animated expanded content + absolute collapsed title */}
          <View style={[styles.centerColumn, { minWidth: titleMinWidth }]}>
            <Animated.View style={expandedStyle}>
              <ChannelInfoExpandedContent
                channel={channel}
                participantsCount={participantsCount}
                onHeightMeasured={handleHeightMeasured}
              />
            </Animated.View>
            {/* Collapsed title sits at top:0 inside the center column.
                minHeight:32 on centerColumn keeps this within bounds on Android. */}
            <Animated.View style={[styles.collapsedTitleRow, titleStyle]}>
              <Text style={styles.collapsedName} numberOfLines={1}>
                {channel?.name ?? ''}
              </Text>
              <Text style={styles.collapsedSubtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            </Animated.View>
          </View>

          {/* Right: channel ID, fades out when collapsed */}
          <Animated.View style={[styles.rightColumn, idStyle]}>
            {channel?.id != null && (
              <Text style={styles.channelId}>ID: {channel.id}</Text>
            )}
          </Animated.View>

        </View>
      </View>
    </View>
  );
}
