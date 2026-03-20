import React from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChannelInfoData } from '../ChannelInfoContext';
import { PlaceItem } from '../locations/PlaceItem';
import { useChannelInfoListScroll } from '../scroll/useChannelInfoListScroll';
import { styles } from '../ChannelInfoScreen.styles';
import { spacing } from '../../../types/theme';

const PLACES_TAB_INDEX = 1;

export function PlacesTabScreen() {
  const insets = useSafeAreaInsets();
  const { places } = useChannelInfoData();
  const { onScroll, scrollEventThrottle, onScrollBeginDrag, onScrollEndDrag, onMomentumScrollBegin, onMomentumScrollEnd } =
    useChannelInfoListScroll(PLACES_TAB_INDEX);

  return (
    <FlatList
      data={places}
      keyExtractor={(item) => String(item.id)}
      style={styles.tabScreen}
      contentContainerStyle={[styles.listContent, { paddingBottom: spacing.x + insets.bottom }]}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={onScroll}
      onScrollBeginDrag={onScrollBeginDrag}
      onScrollEndDrag={onScrollEndDrag}
      onMomentumScrollBegin={onMomentumScrollBegin}
      onMomentumScrollEnd={onMomentumScrollEnd}
      renderItem={({ item }) => <PlaceItem item={item} />}
    />
  );
}
