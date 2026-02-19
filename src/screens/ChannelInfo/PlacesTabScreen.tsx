import React from 'react';
import { FlatList } from 'react-native';
import { useChannelInfoData } from './ChannelInfoContext';
import { PlaceItem } from './PlaceItem';
import { useChannelInfoListScroll } from './useChannelInfoListScroll';
import { styles } from './ChannelInfoScreen.styles';

const PLACES_TAB_INDEX = 1;

export function PlacesTabScreen() {
  const { places } = useChannelInfoData();
  const {
    onScroll,
    onScrollEndDrag,
    onMomentumScrollEnd,
    scrollEventThrottle,
  } = useChannelInfoListScroll(PLACES_TAB_INDEX);

  return (
    <FlatList
      data={places}
      keyExtractor={(item) => String(item.id)}
      style={styles.tabScreen}
      contentContainerStyle={styles.listContent}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={onScroll}
      onScrollEndDrag={onScrollEndDrag}
      onMomentumScrollEnd={onMomentumScrollEnd}
      renderItem={({ item }) => <PlaceItem item={item} />}
    />
  );
}
