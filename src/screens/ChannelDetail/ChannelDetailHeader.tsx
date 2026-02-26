/** Figma 9839-2096 (channelType 1), 9855-47001 (channelType 2). */
import React from 'react';
import { View, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { Avatar, type AvatarVariant } from '@components/Avatar';
import type { ChannelItem } from '@api/types/channel';
import { iconBack } from '@assets/icons';
import { getAvatarLetters } from '../../utils/avatarLetters';
import { spacing } from '../../types/theme';
import { styles } from './ChannelDetailHeader.styles';

type Props = {
  channel: ChannelItem | null;
  participantsCount: number;
  onBack: () => void;
  onAvatarPress?: () => void;
  /** channelType 1 = simple, channelType 2 = multi (Figma). */
  avatarVariant: AvatarVariant;
  /** Type 2 = 18, type 1 & 3 = circle. */
  avatarBorderRadius?: number;
};

function formatParticipants(count: number): string {
  if (count === 1) return '1 участник';
  if (count >= 2 && count <= 4) return `${count} участника`;
  return `${count} участников`;
}

export function ChannelDetailHeader({
  channel,
  participantsCount,
  onBack,
  onAvatarPress,
  avatarVariant,
  avatarBorderRadius,
}: Props) {
  const insets = useSafeAreaInsets();
  const letters = getAvatarLetters(channel?.name ?? '');
  const subtitle = formatParticipants(participantsCount);

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing['3x'] }]}>
      <View style={styles.row}>
        <Pressable style={styles.backWrap} onPress={onBack} accessibilityRole="button">
          <Image source={iconBack} style={styles.backImage} resizeMode="contain" />
        </Pressable>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {channel?.name ?? '—'}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
        <View style={styles.avatarWrap}>
          <Pressable
            onPress={onAvatarPress}
            style={styles.avatarPressable}
            accessibilityRole="button"
            accessibilityLabel="Открыть информацию о канале"
          >
            <Avatar letters={letters} variant={avatarVariant} size={36} borderRadius={avatarBorderRadius} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
