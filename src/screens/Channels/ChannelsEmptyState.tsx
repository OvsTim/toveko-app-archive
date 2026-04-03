import React from 'react';
import { View, Image } from 'react-native';
import { Text } from '@components/Text';
import { styles } from './ChannelsEmptyState.styles';

const channelsEmptyIcon = require('../../assets/icons/icon-channels-empty.png');

export function ChannelsEmptyState() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Image source={channelsEmptyIcon} style={styles.icon} resizeMode="contain" />
        </View>
        <View style={styles.textBlock}>
          <Text variant="title" style={styles.title}>
            Каналы не подключены
          </Text>
          <Text variant="body" style={styles.subtitle}>
            Обратитесь к вашему менеджеру
          </Text>
        </View>
      </View>
    </View>
  );
}
