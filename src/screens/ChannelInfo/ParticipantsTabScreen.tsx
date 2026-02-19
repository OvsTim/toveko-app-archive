import React from 'react';
import { FlatList } from 'react-native';
import { useChannelInfoData } from './ChannelInfoContext';
import { AccountItem } from './AccountItem';
import { useChannelInfoListScroll } from './useChannelInfoListScroll';
import { styles } from './ChannelInfoScreen.styles';

const PARTICIPANTS_TAB_INDEX = 0;

export function ParticipantsTabScreen() {
  const { accounts } = useChannelInfoData();
  const {
    onScroll,
    onScrollEndDrag,
    onMomentumScrollEnd,
    scrollEventThrottle,
  } = useChannelInfoListScroll(PARTICIPANTS_TAB_INDEX);

  return (
    <FlatList
      data={accounts}
      keyExtractor={(item) => String(item.id)}
      style={styles.tabScreen}
      contentContainerStyle={styles.listContent}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={onScroll}
      onScrollEndDrag={onScrollEndDrag}
      onMomentumScrollEnd={onMomentumScrollEnd}
      renderItem={({ item }) => <AccountItem item={item} />}
    />
  );
}
