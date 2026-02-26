/** Channel Search; Figma 9782-5993 (with results), 9782-6337 (empty). */
import React, { useEffect, useCallback } from 'react';
import { View, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import type { DisplayChannelItem } from '@screens/Channels/useChannelsController';
import { Text } from '@components';
import { ChannelCard } from '@components/ChannelCard';
import { ChannelSearchHeader } from './ChannelSearchHeader';
import { useChannelSearchController } from './useChannelSearchController';
import { styles } from './ChannelSearchScreen.styles';

const EMPTY_MESSAGE = 'Результатов нет';

type ChannelSearchNavProp = NativeStackNavigationProp<RootStackParamList, 'ChannelSearch'>;

export function ChannelSearchScreen() {
  const navigation = useNavigation<ChannelSearchNavProp>();
  const c = useChannelSearchController();

  const handleOpenChannel = useCallback(
    (item: DisplayChannelItem) => {
      c.openChannel(item);
    },
    [c],
  );

  const handleChannelInfoPress = useCallback(
    (channelId: string) => {
      navigation.navigate('ChannelInfo', { channelId });
    },
    [navigation],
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
      {c.channelsLoading && c.filteredChannels.length === 0 ? (
        <View style={styles.emptyState}>
          <ActivityIndicator size="large" />
        </View>
      ) : showResults ? (
        <FlatList
          data={c.filteredChannels}
          refreshControl={
            <RefreshControl refreshing={c.channelsLoading} onRefresh={c.refetchChannels} />
          }
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ChannelCard
              channelName={item.channelName}
              locationName={item.locationName}
              previewText={item.previewText}
              time={item.time}
              variant={item.variant}
              avatarBorderRadius={item.avatarBorderRadius}
              unreadCount={item.unreadCount}
              isSelected={item.isSelected}
              onPress={() => handleOpenChannel(item)}
              onAvatarPress={() => handleChannelInfoPress(item.id)}
            />
          )}
        />
      ) : c.channelsError ? (
        <View style={[styles.emptyState, styles.errorPadding]}>
          <Text variant="body" style={styles.emptyText}>
            {c.channelsError.message}
          </Text>
          <Text onPress={c.refetchChannels} style={styles.retryLink}>
            Повторить
          </Text>
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text variant="title" style={styles.emptyText}>
            {EMPTY_MESSAGE}
          </Text>
        </View>
      )}
    </View>
  );
}
