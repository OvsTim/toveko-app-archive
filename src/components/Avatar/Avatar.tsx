import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@components/Text';
import { neutral } from '../../types/theme';

const DEFAULT_SIZE = 60;

export type AvatarVariant = 'simple' | 'multi';

export interface AvatarProps {
  letters: string;
  variant?: AvatarVariant;
  /** Size in px; default 60. Figma: 100 (header), 40 (list row). */
  size?: number;
}

export function Avatar({ letters, variant = 'simple', size = DEFAULT_SIZE }: AvatarProps) {
  const bg = variant === 'multi' ? neutral[800] : neutral[200];
  const color = variant === 'multi' ? '#FFFFFF' : neutral[950];
  const fontSize = size >= 100 ? 35 : size >= 60 ? 21 : 14;
  const lineHeight = fontSize;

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
