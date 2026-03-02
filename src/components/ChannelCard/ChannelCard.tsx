import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@components/Text';
import { Avatar } from '@components/Avatar';
import { colors, neutral } from '../../types/theme';
import { getAvatarLetters } from '../../utils/avatarLetters';

export interface ChannelCardProps {
  channelName: string;
  locationName?: string;
  previewText?: string;
  time: string;
  variant?: 'simple' | 'multi' | 'reporting';
  /** Avatar shape: undefined = circle, 18 = rounded (channel type 2). */
  avatarBorderRadius?: number;
  unreadCount?: number;
  isSelected?: boolean;
  onPress?: () => void;
  /** When set, pressing the avatar opens channel info (and does not trigger onPress). */
  onAvatarPress?: () => void;
}

export function ChannelCard({
  channelName,
  locationName,
  previewText,
  time,
  variant = 'simple',
  avatarBorderRadius,
  unreadCount,
  isSelected = false,
  onPress,
  onAvatarPress,
}: ChannelCardProps) {
  const letters = getAvatarLetters(channelName);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {onAvatarPress ? (
        <Pressable style={styles.avatarWrap} onPress={onAvatarPress}>
          <Avatar letters={letters} variant={variant} borderRadius={avatarBorderRadius} />
        </Pressable>
      ) : (
        <View style={styles.avatarWrap}>
          <Avatar letters={letters} variant={variant} borderRadius={avatarBorderRadius} />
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
            <Text variant="body" style={styles.time}>
              {time}
            </Text>
            {unreadCount != null && unreadCount > 0 && (
              <View style={styles.badge}>
                <Text variant="label" style={styles.badgeText} numberOfLines={1}>
                  {unreadCount > 99 ? '99+' : String(unreadCount)}
                </Text>
              </View>
            )}
          </View>
        </View>
        {(locationName != null || previewText != null) && (
          <View style={styles.descriptionCenterWrap}>
            <View style={styles.nameAndPreview}>
              {locationName != null && (
                <Text variant="body" style={styles.secondary} numberOfLines={1}>
                  {locationName}
                </Text>
              )}
              {previewText != null && (
                <Text variant="body" style={styles.preview} numberOfLines={1}>
                  {previewText}
                </Text>
              )}
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const CARD_ROW_MIN_HEIGHT = 76;
const MESSAGE_BLOCK_PADDING_V = 8;
const AVATAR_VISUAL_HEIGHT = 60;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 16,
    minHeight: CARD_ROW_MIN_HEIGHT,
  },
  avatarWrap: {
    paddingVertical: MESSAGE_BLOCK_PADDING_V,
    marginRight: 6,
    justifyContent: 'flex-start',
  },
  messageBlock: {
    flex: 1,
    minHeight: CARD_ROW_MIN_HEIGHT,
    paddingVertical: MESSAGE_BLOCK_PADDING_V,
    paddingRight: 16,
    paddingLeft: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: neutral[200],
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  titleText: {
    flex: 1,
    minWidth: 0,
  },
  channelName: {
    color: colors.text.primary,
  },
  descriptionCenterWrap: {
    position: 'absolute',
    left: 4,
    right: 16,
    top: MESSAGE_BLOCK_PADDING_V,
    height: AVATAR_VISUAL_HEIGHT,
    justifyContent: 'center',
  },
  nameAndPreview: {},
  secondary: {
    color: colors.text.primary,
  },
  preview: {
    color: colors.text.secondary,
  },
  rightColumn: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 6,
  },
  time: {
    color: colors.text.placeholder,
  },
  badge: {
    backgroundColor: neutral[800],
    paddingHorizontal: 6,
    height: 20,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
});
