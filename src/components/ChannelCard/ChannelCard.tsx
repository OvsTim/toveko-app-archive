import React from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { Text } from '@components/Text';
import { Avatar } from '@components/Avatar';
import { colors, neutral } from '../../types/theme';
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
        {unreadCount != null && unreadCount > 0 && (
          <View style={styles.badge}>
            <Text variant="label" style={styles.badgeText} pointerEvents="none">
              {unreadCount > 99 ? '99+' : String(unreadCount)}
            </Text>
          </View>
        )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  titleText: {
    flex: 1,
    minWidth: 0,
  },
  channelName: {
    color: colors.text.primary,
  },
  channelAvatarLabel: {
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  rightColumn: {
    minWidth: 36,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  badge: {
    backgroundColor: neutral[800],
    paddingHorizontal: 6,
    height: 20,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 32,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
});
