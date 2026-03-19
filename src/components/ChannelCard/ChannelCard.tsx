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
  onPress?: () => void;
  /** When set, pressing the avatar opens channel info (and does not trigger onPress). */
  onAvatarPress?: () => void;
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

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {onAvatarPress ? (
        <Pressable style={styles.avatarWrap} onPress={onAvatarPress}>
          {avatarSlot}
        </Pressable>
      ) : (
        <View style={styles.avatarWrap}>
          {avatarSlot}
        </View>
      )}
      <View style={styles.messageBlock}>
        <View style={styles.titleRow}>
          <View style={styles.titleText}>
            <Text variant="title" style={styles.channelName} numberOfLines={1}>
              {channelName}
            </Text>
          </View>
          <View style={styles.rightColumn}>
            {unreadCount != null && unreadCount > 0 && (
              <View style={styles.badge}>
                <Text variant="label" style={styles.badgeText}>
                  {unreadCount > 99 ? '99+' : String(unreadCount)}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Pressable>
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
