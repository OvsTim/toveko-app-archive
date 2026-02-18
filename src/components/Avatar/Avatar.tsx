import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@components/Text';
import { neutral } from '../../types/theme';

const SIZE = 60;
const RADIUS = SIZE / 2;

export type AvatarVariant = 'simple' | 'multi';

export interface AvatarProps {
  letters: string;
  variant?: AvatarVariant;
}

export function Avatar({ letters, variant = 'simple' }: AvatarProps) {
  const bg = variant === 'multi' ? neutral[800] : neutral[200];
  const color = variant === 'multi' ? '#FFFFFF' : neutral[950];

  return (
    <View style={[styles.root, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color }]} numberOfLines={1}>
        {letters.slice(0, 2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: SIZE,
    height: SIZE,
    borderRadius: RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 21,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
