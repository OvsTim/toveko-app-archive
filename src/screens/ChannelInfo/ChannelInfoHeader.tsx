/** Figma 9812-3705: back (chevron-left) + column(avatar 100, channel name, "N участника"). */
import React from 'react';
import { View, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { Avatar } from '@components/Avatar';
import type { ChannelItem } from '@api/types/channel';
import { getAvatarLetters } from '../../utils/avatarLetters';
import { iconBack } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelInfoHeader.styles';

type Props = {
  channel: ChannelItem;
  participantsCount: number;
  onBack: () => void;
};

export function ChannelInfoHeader({ channel, participantsCount, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const letters = getAvatarLetters(channel.name);
  const subtitle =
    participantsCount === 1
      ? '1 участник'
      : participantsCount >= 2 && participantsCount <= 4
        ? `${participantsCount} участника`
        : `${participantsCount} участников`;

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing['3x'] }]}>
      <View style={styles.infoRow}>
        <View style={styles.backButtonWrap}>
          <Pressable style={styles.backButton} onPress={onBack} accessibilityRole="button">
            <Image source={iconBack} style={styles.backImage} resizeMode="contain" />
          </Pressable>
        </View>
        <View style={styles.infoColumn}>
          <Avatar letters={letters} variant="multi" size={100} />
          <View style={styles.nameBlock}>
            <Text style={styles.name} numberOfLines={1}>
              {channel.name}
            </Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
