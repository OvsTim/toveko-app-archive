import React from 'react';
import { FlatList } from 'react-native';
import { useChannelInfoData } from './ChannelInfoContext';
import { PlaceItem } from './PlaceItem';
import { styles } from './ChannelInfoScreen.styles';

export function PlacesTabScreen() {
  const { places } = useChannelInfoData();

  return (
    <FlatList
      data={places}
      keyExtractor={(item) => String(item.id)}
      style={styles.tabScreen}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => <PlaceItem item={item} />}
    />
  );
}
