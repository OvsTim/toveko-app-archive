import React, { useEffect, useCallback, useState, useRef } from 'react';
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

  const handleSearchPress = useCallback(() => {
    navigation.navigate('ChannelSearch');
  }, [navigation]);

  const handleChannelInfoPress = useCallback(
    (channelId: string) => {
      navigation.navigate('ChannelInfo', { channelId });
    },
    [navigation],
  );

  const handleScroll = useCallback(
    Animated.event(
      [{ nativeEvent: { contentOffset: { y: scrollY } } }],
      {
        useNativeDriver: false,
        listener: (e: { nativeEvent: { contentOffset: { y: number } } }) => {
          handleSearchScrollY(e.nativeEvent.contentOffset.y);
        },
      },
    ),
    [scrollY, handleSearchScrollY],
  );

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelsHeader
          onSearchPress={handleSearchPress}
          onProfilePress={handleProfilePress}
          scrollY={scrollY}
          collapseRangePx={HEADER_COLLAPSE_RANGE_PX}
          searchRowExpanded={searchRowExpanded}
        />
      ),
    });
  }, [
    navigation,
    handleSearchPress,
    handleProfilePress,
    scrollY,
    searchRowExpanded,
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

  return (
    <View style={styles.container}>
      <FlatList
        data={c.channels}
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
    </View>
  );
}
