import React from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator, Platform } from 'react-native';
import { Text } from '@components/Text';
import { Avatar } from '@components/Avatar';
import { colors, neutral, typography } from '../../types/theme';
import { getAvatarLetters } from '../../utils/avatarLetters';

export interface ChannelCardProps {
  channelName: string;
  variant?: 'simple' | 'multi' | 'reporting';
  /** Avatar shape: undefined = circle, 18 = rounded (channel type 2). */
  avatarBorderRadius?: number;
  unreadCount?: number;
  /**
   * Message block to the right of the avatar (title + badge). When `onChannelNamePress` is omitted,
   * the title is included—full block is one target. When `onChannelNamePress` is set, the name is a separate target.
   */
  onPress?: () => void;
  /** Avatar; typically the same action as `onPress` for channel list → detail. */
  onAvatarPress?: () => void;
  /** Optional: only the channel name; use when the name should not fire `onPress` (e.g. open info). */
  onChannelNamePress?: () => void;
  /** When true, show activity indicator in avatar slot (keeps layout stable). */
  avatarLoading?: boolean;
}

export function ChannelCard({
  channelName,
  variant = 'simple',
  avatarBorderRadius,
  unreadCount,
  onPress,
  onAvatarPress,
  onChannelNamePress,
  avatarLoading = false,
}: ChannelCardProps) {
  const letters = getAvatarLetters(channelName);

  const avatarSlot =
    avatarLoading ? (
      <ActivityIndicator size="small" />
    ) : (
      <Avatar
        letters={letters}
        variant={variant}
        size={AVATAR_SIZE}
        borderRadius={avatarBorderRadius}
        textStyle={styles.channelAvatarLabel}
      />
    );

  const title = (
    <Text variant="title" style={styles.channelName} numberOfLines={1} pointerEvents="none">
      {channelName}
    </Text>
  );

  const showUnread = unreadCount != null && unreadCount > 0;
  const unreadLabel = showUnread ? (unreadCount > 99 ? '99+' : String(unreadCount)) : '';

  const messageInner = (
    <View style={styles.titleRow}>
      {onChannelNamePress ? (
        <Pressable style={styles.titleText} onPress={onChannelNamePress}>
          {title}
        </Pressable>
      ) : (
        <View style={styles.titleText}>{title}</View>
      )}
      <View style={styles.rightColumn}>
        {showUnread ? (
          <View style={styles.unreadStack}>
            <View style={styles.badgeGlow} pointerEvents="none" />
            <View style={styles.badge}>
              <Text variant="label" style={styles.badgeText} pointerEvents="none">
                {unreadLabel}
              </Text>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );

  return (
    <View style={styles.card}>
      {onAvatarPress ? (
        <Pressable style={styles.avatarWrap} onPress={onAvatarPress}>
          {avatarSlot}
        </Pressable>
      ) : (
        <View style={styles.avatarWrap}>
          {avatarSlot}
        </View>
      )}
      {onPress ? (
        <Pressable style={styles.messageBlock} onPress={onPress}>
          {messageInner}
        </Pressable>
      ) : (
        <View style={styles.messageBlock}>{messageInner}</View>
      )}
    </View>
  );
}

const CARD_ROW_MIN_HEIGHT = 60;
const MESSAGE_BLOCK_PADDING_V = 8;
const AVATAR_SIZE = 44;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    minHeight: CARD_ROW_MIN_HEIGHT,
  },
  avatarWrap: {
    zIndex: 1,
    width: AVATAR_SIZE,
    minHeight: AVATAR_SIZE + MESSAGE_BLOCK_PADDING_V * 2,
    paddingVertical: MESSAGE_BLOCK_PADDING_V,
    marginRight: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBlock: {
    flex: 1,
    minHeight: CARD_ROW_MIN_HEIGHT,
    paddingVertical: MESSAGE_BLOCK_PADDING_V,
    paddingRight: 16,
    paddingLeft: 4,
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: neutral[200],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  titleText: {
    flex: 1,
    minWidth: 0,
  },
  channelName: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.medium,
    lineHeight: 18,
  },
  channelAvatarLabel: {
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  rightColumn: {
    minWidth: 26,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  unreadStack: {
    position: 'relative',
    minHeight: 28,
    minWidth: 26,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  badgeGlow: {
    position: 'absolute',
    right: -5,
    top: -4,
    width: 36,
    height: 28,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    ...Platform.select({
      ios: {
        shadowColor: '#FFFFFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.9,
        shadowRadius: 5.2,
      },
      default: {
        opacity: 0.45,
      },
    }),
  },
  badge: {
    zIndex: 1,
    backgroundColor: neutral[800],
    paddingHorizontal: 6,
    height: 20,
    minWidth: 20,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: typography.fontFamily.medium,
    lineHeight: 18,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
