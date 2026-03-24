import React, { useMemo, useState, useCallback } from 'react';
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
const VIEWPORT_FIT_EPSILON_PX = 2;

export function ParticipantsTabScreen() {
  const insets = useSafeAreaInsets();
  const { accounts } = useChannelInfoData();
  const { expandedHeaderHeight } = useChannelInfoScroll();
  const [viewportHeight, setViewportHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const baseBottomPadding = spacing['4x'] + insets.bottom + expandedHeaderHeight;
  const shortListFooterHeight = expandedHeaderHeight + 1;
  const effectiveContentHeight = Math.max(0, contentHeight - baseBottomPadding - shortListFooterHeight);
  const isViewportKnown = viewportHeight > 0 && contentHeight > 0;
  const availableScrollRange = Math.max(0, effectiveContentHeight - viewportHeight);
  const isVeryShortList = isViewportKnown && availableScrollRange <= expandedHeaderHeight + VIEWPORT_FIT_EPSILON_PX;
  const { listRef, scrollHandler, scrollEventThrottle, onTouchStart, onTouchMove } = useChannelInfoListScroll(
    PARTICIPANTS_TAB_INDEX,
    { collapseOnAnyPositiveScroll: isVeryShortList },
  );
  const handleLayout = useCallback((event: { nativeEvent: { layout: { height: number } } }) => {
    setViewportHeight(event.nativeEvent.layout.height);
  }, []);

  const handleContentSizeChange = useCallback((_w: number, h: number) => {
    setContentHeight(h);
  }, []);

  const contentContainerStyle = useMemo(
    () => ({
      paddingBottom: baseBottomPadding,
    }),
    [baseBottomPadding],
  );

  return (
    <AnimatedFlatList
      ref={listRef}
      data={accounts}
      keyExtractor={item => String((item as any).id)}
      style={styles.tabScreen}
      bounces={!isVeryShortList}
      alwaysBounceVertical={!isVeryShortList}
      overScrollMode={isVeryShortList ? 'never' : 'always'}
      onLayout={handleLayout}
      onContentSizeChange={handleContentSizeChange}
      contentContainerStyle={contentContainerStyle}
      ListFooterComponent={<View style={{ height: shortListFooterHeight }} />}
      onTouchStart={isVeryShortList ? onTouchStart : undefined}
      onTouchMove={isVeryShortList ? onTouchMove : undefined}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={scrollHandler}
      renderItem={({ item }) => <AccountItem item={item as any} />}
    />
  );
}
