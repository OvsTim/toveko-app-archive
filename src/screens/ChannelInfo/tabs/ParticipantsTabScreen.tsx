import React, { useMemo } from 'react';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';
import { useChannelInfoData } from '../ChannelInfoContext';
import { AccountItem } from '../participants/AccountItem';
import { useChannelInfoListScroll } from '../scroll/useChannelInfoListScroll';
import { useChannelInfoScroll } from '../scroll/ChannelInfoScrollContext';
import { styles } from '../ChannelInfoScreen.styles';
import { spacing } from '../../../types/theme';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const PARTICIPANTS_TAB_INDEX = 0;

export function ParticipantsTabScreen() {
  const insets = useSafeAreaInsets();
  const { accounts } = useChannelInfoData();
  const { expandedHeaderHeight } = useChannelInfoScroll();
  const isVeryShortList = accounts.length <= 2;
  const { listRef, scrollHandler, scrollEventThrottle, onTouchMove } = useChannelInfoListScroll(
    PARTICIPANTS_TAB_INDEX,
    isVeryShortList,
  );

  const contentContainerStyle = useMemo(
    () => ({
      paddingBottom: spacing['4x'] + insets.bottom + expandedHeaderHeight,
    }),
    [expandedHeaderHeight, insets.bottom],
  );

  return (
    <AnimatedFlatList
      ref={listRef}
      data={accounts}
      keyExtractor={item => String((item as any).id)}
      style={styles.tabScreen}
      bounces
      alwaysBounceVertical
      overScrollMode="always"
      contentContainerStyle={contentContainerStyle}
      ListFooterComponent={isVeryShortList ? <View style={{ height: expandedHeaderHeight + 1 }} /> : null}
      onTouchMove={isVeryShortList ? onTouchMove : undefined}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={scrollHandler}
      renderItem={({ item }) => <AccountItem item={item as any} />}
    />
  );
}
