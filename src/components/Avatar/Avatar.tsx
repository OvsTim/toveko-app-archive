import React from 'react';
import { View, StyleSheet, Image, Platform, type StyleProp, type TextStyle } from 'react-native';
import { Text } from '@components/Text';
import { neutral } from '../../types/theme';
import { iconAvatarReporting } from '@assets/icons';

const DEFAULT_SIZE = 60;
/** Type 2 channel avatar radius at 60px; scaled by size so it stays a rounded rect, not a circle. */
const TYPE2_RADIUS_AT_60 = 18;

export type AvatarVariant = 'simple' | 'multi' | 'reporting';

export interface AvatarProps {
  letters: string;
  variant?: AvatarVariant;
  /** Size in px; default 60. Figma: 100 (header), 40 (list row). */
  size?: number;
  /** Border radius in px. Omit for circle (size/2). Pass 18 for type 2 (scaled by size). */
  borderRadius?: number;
  /** Optional text style override for avatar initials. */
  textStyle?: StyleProp<TextStyle>;
}

export function Avatar({
  letters,
  variant = 'simple',
  size = DEFAULT_SIZE,
  borderRadius: borderRadiusProp,
  textStyle,
}: AvatarProps) {
  const darkBg = neutral[800];
  const bg = variant === 'simple' ? neutral[200] : darkBg;
  const color = variant === 'simple' ? neutral[950] : '#FFFFFF';
  const fontSize = size >= 100 ? 35 : size >= 60 ? 21 : 14;
  const lineHeight = size;
  const androidTextDefaults: TextStyle =
    Platform.OS === 'android'
      ? {
          // Samsung/Android devices can render Text glyphs with extra internal padding.
          // This keeps avatar initials visually centered.
          includeFontPadding: false,
          textAlignVertical: 'center',
        }
      : {};
  const borderRadius =
    borderRadiusProp != null
      ? borderRadiusProp === TYPE2_RADIUS_AT_60
        ? Math.round((TYPE2_RADIUS_AT_60 * size) / DEFAULT_SIZE)
        : borderRadiusProp
      : size / 2;

  if (variant === 'reporting') {
    const iconSize = Math.round(size * (32 / 60));
    return (
      <View style={[styles.root, { width: size, height: size, borderRadius, backgroundColor: bg }]}>
        <Image
          source={iconAvatarReporting}
          style={{ width: iconSize, height: iconSize }}
          resizeMode="contain"
          pointerEvents="none"
        />
      </View>
    );
  }

  return (
    <View style={[styles.root, { width: size, height: size, borderRadius, backgroundColor: bg }]}>
      <Text
        style={[styles.text, androidTextDefaults, { color, fontSize, lineHeight }, textStyle]}
        numberOfLines={1}
        pointerEvents="none"
      >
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
    textAlign: 'center',
  },
});
