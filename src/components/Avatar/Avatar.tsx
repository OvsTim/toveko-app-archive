import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text } from '@components/Text';
import { neutral } from '../../types/theme';
import { iconAvatarReporting } from '@assets/icons';

const DEFAULT_SIZE = 60;

export type AvatarVariant = 'simple' | 'multi' | 'reporting';

export interface AvatarProps {
  letters: string;
  variant?: AvatarVariant;
  /** Size in px; default 60. Figma: 100 (header), 40 (list row). */
  size?: number;
}

export function Avatar({ letters, variant = 'simple', size = DEFAULT_SIZE }: AvatarProps) {
  const darkBg = neutral[800];
  const bg = variant === 'simple' ? neutral[200] : darkBg;
  const color = variant === 'simple' ? neutral[950] : '#FFFFFF';
  const fontSize = size >= 100 ? 35 : size >= 60 ? 21 : 14;
  const lineHeight = fontSize;

  if (variant === 'reporting') {
    const iconSize = Math.round(size * (32 / 60));
    return (
      <View style={[styles.root, { width: size, height: size, borderRadius: size / 2, backgroundColor: bg }]}>
        <Image
          source={iconAvatarReporting}
          style={{ width: iconSize, height: iconSize }}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <View style={[styles.root, { width: size, height: size, borderRadius: size / 2, backgroundColor: bg }]}>
      <Text style={[styles.text, { color, fontSize, lineHeight }]} numberOfLines={1}>
        {letters.slice(0, 2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
