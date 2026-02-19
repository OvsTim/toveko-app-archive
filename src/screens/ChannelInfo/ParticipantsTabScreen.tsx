import React from 'react';
import { FlatList } from 'react-native';
import { useChannelInfoData } from './ChannelInfoContext';
import { AccountItem } from './AccountItem';
import { styles } from './ChannelInfoScreen.styles';

export function ParticipantsTabScreen() {
  const { accounts } = useChannelInfoData();

  return (
    <FlatList
      data={accounts}
      keyExtractor={(item) => String(item.id)}
      style={styles.tabScreen}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => <AccountItem item={item} />}
    />
  );
}
