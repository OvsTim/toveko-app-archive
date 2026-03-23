import React from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';
import { useChannelInfoData } from '../ChannelInfoContext';
import { AccountItem } from '../participants/AccountItem';
import { useChannelInfoListScroll } from '../scroll/useChannelInfoListScroll';
import { styles } from '../ChannelInfoScreen.styles';
import { spacing } from '../../../types/theme';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const PARTICIPANTS_TAB_INDEX = 0;

export function ParticipantsTabScreen() {
  const insets = useSafeAreaInsets();
  const { accounts } = useChannelInfoData();
  const { listRef, scrollHandler, scrollEventThrottle } = useChannelInfoListScroll(PARTICIPANTS_TAB_INDEX, accounts.length);

  return (
    <AnimatedFlatList
      ref={listRef}
      data={accounts}
      keyExtractor={item => String((item as any).id)}
      style={styles.tabScreen}
      contentContainerStyle={{ paddingBottom: spacing['4x'] + insets.bottom }}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={scrollHandler}
      renderItem={({ item }) => <AccountItem item={item as any} />}
    />
  );
}
