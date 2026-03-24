import React from 'react';
import { View, Image } from 'react-native';
import { Text } from '@components/Text';
import { neutral } from '../../types/theme';
import { styles } from './ChannelDetailEmptyState.styles';
export const iconMessageSquareText = require('../../assets/icons/message-square-text.png');
/** Figma 9877-39528: icon 40×40 (message-square-text) + single line "Нет отзывов по этой локации" (Heading/Section, #A3A3A3). */
export function ChannelDetailEmptyState() {
  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.content}>
        <View style={[styles.iconWrapper, styles.iconBg]}>
          <Image source={iconMessageSquareText} style={styles.icon} resizeMode="contain" />
        </View>
        <Text variant="title" style={[styles.title, { color: neutral[400] }]}>
          Нет отзывов по этой локации
        </Text>
      </View>
    </View>
  );
}
