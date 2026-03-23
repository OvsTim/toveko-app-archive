import React from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';
import { useChannelInfoData } from '../ChannelInfoContext';
import { PlaceItem } from '../locations/PlaceItem';
import { useChannelInfoListScroll } from '../scroll/useChannelInfoListScroll';
import { styles } from '../ChannelInfoScreen.styles';
import { spacing } from '../../../types/theme';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const PLACES_TAB_INDEX = 1;

export function PlacesTabScreen() {
  const insets = useSafeAreaInsets();
  const { places } = useChannelInfoData();
  const { listRef, scrollHandler, scrollEventThrottle } = useChannelInfoListScroll(PLACES_TAB_INDEX, places.length);

  return (
    <AnimatedFlatList
      ref={listRef}
      data={places}
      keyExtractor={item => String((item as any).id)}
      style={styles.tabScreen}
      contentContainerStyle={{ paddingBottom: spacing['4x'] + insets.bottom }}
      scrollEventThrottle={scrollEventThrottle}
      onScroll={scrollHandler}
      renderItem={({ item }) => <PlaceItem item={item as any} />}
    />
  );
}
