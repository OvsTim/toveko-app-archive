import React, { useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
  ActivityIndicator,
  RefreshControl,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { Text as AppText } from '@components/Text';
import { ChannelCard } from '@components/ChannelCard';
import { ChannelsHeader } from './ChannelsHeader';
import { useChannelsController, type DisplayChannelItem } from './useChannelsController';
import { useDelayedScrollExpandCollapse } from '@hooks/useDelayedScrollExpandCollapse';
import { styles } from './ChannelsScreen.styles';

/** Scroll distance (px) over which the header collapses from fully expanded to fully collapsed (animation). */
const HEADER_COLLAPSE_RANGE_PX = 36;
/** Hysteresis for search row state: expand when y <= 20, collapse when y >= 40; 1 s delay before commit. */
const SEARCH_EXPAND_THRESHOLD_PX = 20;
const SEARCH_COLLAPSE_THRESHOLD_PX = 40;
const SEARCH_COMMIT_DELAY_MS = 1000;

type ChannelsNavProp = NativeStackNavigationProp<RootStackParamList, 'Channels'>;

export function ChannelsScreen() {
  const navigation = useNavigation<ChannelsNavProp>();
  const c = useChannelsController();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [searchRowExpanded, handleSearchScrollY] = useDelayedScrollExpandCollapse({
    expandThreshold: SEARCH_EXPAND_THRESHOLD_PX,
    collapseThreshold: SEARCH_COLLAPSE_THRESHOLD_PX,
    commitDelayMs: SEARCH_COMMIT_DELAY_MS,
  });

  const handleOpenChannel = useCallback(
    (item: DisplayChannelItem) => {
      c.openChannel(item.id);
      if (item.variant === 'reporting') {
        navigation.navigate('ChannelInfo', { channelId: item.id });
      } else {
        navigation.navigate('ChannelDetail', {
          channelId: item.id,
          avatarBorderRadius: item.avatarBorderRadius,
        });
      }
    },
    [navigation, c],
  );

  const handleProfilePress = useCallback(() => {
    c.openProfile();
    navigation.navigate('Profile');
  }, [navigation, c]);

  const searchRowExpandedOrHasQuery = searchRowExpanded || c.searchQuery.length > 0;

  const handleChannelInfoPress = useCallback(
    (channelId: string) => {
      navigation.navigate('ChannelInfo', { channelId });
    },
    [navigation],
  );

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
      listener: (e: { nativeEvent: { contentOffset: { y: number } } }) => {
        handleSearchScrollY(e.nativeEvent.contentOffset.y);
      },
    },
  );

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelsHeader
          searchQuery={c.searchQuery}
          setSearchQuery={c.setSearchQuery}
          onCancel={c.clearSearch}
          onProfilePress={handleProfilePress}
          scrollY={scrollY}
          collapseRangePx={HEADER_COLLAPSE_RANGE_PX}
          searchRowExpanded={searchRowExpandedOrHasQuery}
        />
      ),
    });
  }, [
    navigation,
    c.searchQuery,
    c.setSearchQuery,
    c.clearSearch,
    handleProfilePress,
    scrollY,
    searchRowExpandedOrHasQuery,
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

  return (
    <View style={styles.container}>
      {showEmptyFilterState ? (
        <View style={styles.emptyState}>
          <AppText variant="title" style={styles.emptyText}>
            Результатов нет
          </AppText>
        </View>
      ) : (
        <FlatList
          data={c.displayChannels}
          refreshControl={
            <RefreshControl refreshing={c.channelsLoading} onRefresh={c.refetchChannels} />
          }
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          scrollEventThrottle={8}
          onScroll={handleScroll}
          renderItem={({ item }) => (
            <ChannelCard
              channelName={item.channelName}
              variant={item.variant}
              avatarBorderRadius={item.avatarBorderRadius}
              unreadCount={item.unreadCount}
              onPress={() => handleOpenChannel(item)}
              onAvatarPress={() => handleChannelInfoPress(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}
