import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '@navigation/types';
import { Text } from '@components/Text';

type ChannelDetailRouteProp = RouteProp<RootStackParamList, 'ChannelDetail'>;

type Props = {
  route: ChannelDetailRouteProp;
};

export function ChannelDetailScreen({ route }: Props) {
  const { channelId } = route.params;

  return (
    <View style={styles.container}>
      <Text variant="body">Channel detail</Text>
      <Text variant="body" style={styles.channelId}>
        channelId: {channelId}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  channelId: {
    marginTop: 8,
  },
});
