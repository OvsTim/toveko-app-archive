import React, { useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Text,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '@navigation/types';
import { ChannelCard } from '@components/ChannelCard';
import { spacing } from '../../types/theme';
import { ChannelsHeader } from './ChannelsHeader';
import { useChannelsController, type DisplayChannelItem } from './useChannelsController';
import { styles } from './ChannelsScreen.styles';
import { ChannelsEmptyState } from './ChannelsEmptyState';

type ChannelsNavProp = NativeStackNavigationProp<RootStackParamList, 'Channels'>;

export function ChannelsScreen() {
  const navigation = useNavigation<ChannelsNavProp>();
  const insets = useSafeAreaInsets();
  const c = useChannelsController();
  const safeBottomInset = Platform.OS === 'android' ? Math.max(insets.bottom, spacing.xl) : insets.bottom;

  const handleOpenChannel = useCallback(
    (item: DisplayChannelItem) => {
      c.openChannel(item.id);
      if (item.variant === 'reporting') {
        navigation.navigate('ReportsChannelDetail', {
          channelId: item.id,
          avatarBorderRadius: item.avatarBorderRadius,
        });
      } else {
        navigation.navigate('ChannelDetail', {
          channelId: item.id,
          avatarBorderRadius: item.avatarBorderRadius,
          listUnreadCount: item.unreadCount,
          entrySource: 'list',
        });
      }
    },
    [navigation, c],
  );

  const handleProfilePress = useCallback(() => {
    c.openProfile();
    navigation.navigate('Profile');
  }, [navigation, c]);

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelsHeader
          isSearchMode={c.isSearchMode}
          searchQuery={c.searchQuery}
          setSearchQuery={c.setSearchQuery}
          onSearchPress={c.enterSearchMode}
          onCancelPress={c.exitSearchMode}
          onProfilePress={handleProfilePress}
        />
      ),
    });
  }, [
    navigation,
    c.isSearchMode,
    c.searchQuery,
    c.setSearchQuery,
    c.enterSearchMode,
    c.exitSearchMode,
    handleProfilePress,
  ]);

  if (c.channelsLoading && c.channels.length === 0) {
    return (
      <View style={[styles.container, styles.loadingCenter]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (c.channelsError && c.channels.length === 0) {
    return (
      <View style={[styles.container, styles.errorCenter]}>
        <Text style={styles.errorMessage}>{c.channelsError.message}</Text>
        <Text onPress={c.refetchChannels} style={styles.retryLink}>
          Повторить
        </Text>
      </View>
    );
  }

  const showEmptyFilterState =
    c.searchQuery.trim().length > 0 && c.displayChannels.length === 0;
  const showNoChannelsState =
    c.searchQuery.trim().length === 0 &&
    !c.channelsLoading &&
    !c.channelsError &&
    c.channels.length === 0;

  const renderEmptyComponent = () => {
    if (showEmptyFilterState) {
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Результатов нет</Text>
        </View>
      );
    }
    if (showNoChannelsState) {
      return <ChannelsEmptyState />;
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={c.displayChannels}
        refreshControl={
          <RefreshControl refreshing={c.channelsLoading} onRefresh={c.refetchChannels} />
        }
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: spacing.xl + safeBottomInset },
          c.displayChannels.length === 0 && styles.emptyListContent,
        ]}
        ListEmptyComponent={renderEmptyComponent}
        renderItem={({ item }) => (
          <ChannelCard
            channelName={item.channelName}
            variant={item.variant}
            avatarBorderRadius={item.avatarBorderRadius}
            unreadCount={item.unreadCount}
            onPress={() => handleOpenChannel(item)}
            onAvatarPress={() => handleOpenChannel(item)}
            avatarLoading={false}
          />
        )}
      />
    </View>
  );
}
