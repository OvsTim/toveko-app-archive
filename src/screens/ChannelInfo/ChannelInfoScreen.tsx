import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@components/Text';

export function ChannelInfoScreen() {
  return (
    <View style={styles.container}>
      <Text variant="body">Channel info</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
