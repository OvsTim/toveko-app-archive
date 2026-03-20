import React from 'react';
import { View } from 'react-native';
import { Text } from '@components/Text';
import { Avatar } from '@components/Avatar';
import type { ChannelItem } from '@api/types/channel';
import { getAvatarLetters } from '../../../utils/avatarLetters';
import { spacing, typography, neutral } from '../../../types/theme';
import { StyleSheet } from 'react-native';

type Props = {
  channel: ChannelItem | null;
  participantsCount: number;
  onHeightMeasured: (height: number) => void;
};

function participantLabel(count: number): string {
  if (count === 1) return '1 участник';
  if (count >= 2 && count <= 4) return `${count} участника`;
  return `${count} участников`;
}

function avatarVariantForType(type: number | string | undefined): 'simple' | 'multi' | 'reporting' {
  const t = Number(type);
  if (t === 1) return 'simple';
  if (t === 3) return 'reporting';
  return 'multi';
}

function avatarBorderRadiusForType(type: number | string | undefined): number | undefined {
  return Number(type) === 2 ? 18 : undefined;
}

export function ChannelInfoExpandedContent({ channel, participantsCount, onHeightMeasured }: Props) {
  const letters = getAvatarLetters(channel?.name ?? '');
  const channelType = channel?.channelType;

  return (
    <View
      onLayout={e => onHeightMeasured(e.nativeEvent.layout.height)}
      style={styles.container}
    >
      <Avatar
        letters={letters}
        variant={avatarVariantForType(channelType)}
        size={100}
        borderRadius={avatarBorderRadiusForType(channelType)}
      />
      <View style={styles.nameBlock}>
        <Text style={styles.name} numberOfLines={2}>
          {channel?.name ?? 'Загрузка...'}
        </Text>
        <Text style={styles.subtitle}>{participantLabel(participantsCount)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F5F5',
    width: '100%',
    alignItems: 'center',
    paddingBottom: spacing['3x'],
    gap: spacing['2x'],
  },
  nameBlock: {
    width: '100%',
    alignItems: 'center',
    gap: 2,
  },
  name: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.medium,
    lineHeight: 24,
    color: neutral[950],
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: neutral[400],
    textAlign: 'center',
  },
});
