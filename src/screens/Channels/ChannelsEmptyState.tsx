import React from 'react';
import { View, Image } from 'react-native';
import { Text } from '@components/Text';
import { neutral } from '../../types/theme';
import { styles } from './ChannelsEmptyState.styles';

export const iconMessageSquareText = require('../../assets/icons/message-square-text.png');

export function ChannelsEmptyState() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.iconWrapper, styles.iconBg]}>
          <Image source={iconMessageSquareText} style={styles.icon} resizeMode="contain" />
        </View>
        <Text variant="title" style={[styles.title, { color: neutral[400] }]}>
          У вас отсутствуют связанные каналы
        </Text>
      </View>
    </View>
  );
}
