import React from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChannelInfoData } from '../ChannelInfoContext';
import { AccountItem } from '../participants/AccountItem';
import { useChannelInfoListScroll } from '../scroll/useChannelInfoListScroll';
import { styles } from '../ChannelInfoScreen.styles';
import { spacing } from '../../../types/theme';

const PARTICIPANTS_TAB_INDEX = 0;

export function ParticipantsTabScreen() {
  const insets = useSafeAreaInsets();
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
      contentContainerStyle={[styles.listContent, { paddingBottom: spacing.x + insets.bottom }]}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={onScroll}
      onScrollEndDrag={onScrollEndDrag}
      onMomentumScrollEnd={onMomentumScrollEnd}
      renderItem={({ item }) => <AccountItem item={item} />}
    />
  );
}
