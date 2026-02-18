/** Channel Search; Figma 9782-5993 (with results), 9782-6337 (empty). */
import React, { useEffect, useCallback } from 'react';
import { View, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@components/Text';
import { ChannelCard } from '@components/ChannelCard';
import { ChannelSearchHeader } from './ChannelSearchHeader';
import { useChannelSearchController } from './useChannelSearchController';
import { styles } from './ChannelSearchScreen.styles';

const EMPTY_MESSAGE = 'Результатов нет';

export function ChannelSearchScreen() {
  const navigation = useNavigation();
  const c = useChannelSearchController();

  const handleOpenChannel = useCallback(
    (id: string) => {
      c.openChannel(id);
    },
    [c],
  );

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelSearchHeader
          searchQuery={c.searchQuery}
          setSearchQuery={c.setSearchQuery}
          onBack={c.goBack}
        />
      ),
    });
  }, [
    navigation,
    c.searchQuery,
    c.setSearchQuery,
    c.goBack,
  ]);

  const hasQuery = c.searchQuery.trim().length > 0;
  const showResults = hasQuery && c.filteredChannels.length > 0;

  return (
    <View style={styles.container}>
      {showResults ? (
        <FlatList
          data={c.filteredChannels}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ChannelCard
              channelName={item.channelName}
              locationName={item.locationName}
              previewText={item.previewText}
              time={item.time}
              variant={item.variant}
              unreadCount={item.unreadCount}
              isSelected={item.isSelected}
              onPress={() => handleOpenChannel(item.id)}
            />
          )}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text variant='title' style={styles.emptyText}>
            {EMPTY_MESSAGE}
          </Text>
        </View>
      )}
    </View>
  );
}
