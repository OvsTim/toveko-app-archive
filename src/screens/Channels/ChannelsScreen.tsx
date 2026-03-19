import React, { useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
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

/** Backward jumps larger than this (px) are ignored to avoid layout-induced flicker on Android. */
const SCROLL_BACKWARD_IGNORE_THRESHOLD_PX = 15;
/** Reveal search only after clear upward movement. */
const SEARCH_REVEAL_SCROLL_UP_THRESHOLD_PX = 2;
const HEADER_TRANSITION_DURATION_MS = 200;

type ChannelsNavProp = NativeStackNavigationProp<RootStackParamList, 'Channels'>;

export function ChannelsScreen() {
  const navigation = useNavigation<ChannelsNavProp>();
  const insets = useSafeAreaInsets();
  const c = useChannelsController();
  const safeBottomInset = Platform.OS === 'android' ? Math.max(insets.bottom, spacing.xl) : insets.bottom;
  const scrollYRef = useRef(0);
  const prevRawScrollYRef = useRef(0);
  const searchRevealedRef = useRef(false);
  const headerProgress = useRef(new Animated.Value(0)).current;
  const headerHeightProgress = useRef(new Animated.Value(0)).current;
  const headerTargetRef = useRef(0);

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
        });
      }
    },
    [navigation, c],
  );

  const handleProfilePress = useCallback(() => {
    c.openProfile();
    navigation.navigate('Profile');
  }, [navigation, c]);

  const handleChannelInfoPress = useCallback(
    (channelId: string) => {
      navigation.navigate('ChannelInfo', { channelId });
    },
    [navigation],
  );

  const handleScroll = useCallback(
    (e: { nativeEvent: { contentOffset: { y: number } } }) => {
      const raw = e.nativeEvent.contentOffset.y;
      const prevRaw = prevRawScrollYRef.current;
      prevRawScrollYRef.current = raw;
      const prev = scrollYRef.current;
      const ignore = SCROLL_BACKWARD_IGNORE_THRESHOLD_PX;
      const y = raw >= prev - ignore ? raw : prev;
      scrollYRef.current = y;

      // Search starts hidden and is revealed on the first upward scroll gesture.
      const isScrollingUp =
        prevRaw > 0 && raw < prevRaw - SEARCH_REVEAL_SCROLL_UP_THRESHOLD_PX;
      if (isScrollingUp && !searchRevealedRef.current) {
        searchRevealedRef.current = true;
        if (headerTargetRef.current !== 1) {
          headerTargetRef.current = 1;
          Animated.parallel([
            Animated.timing(headerProgress, {
              toValue: 1,
              duration: HEADER_TRANSITION_DURATION_MS,
              useNativeDriver: true,
            }),
            Animated.timing(headerHeightProgress, {
              toValue: 1,
              duration: HEADER_TRANSITION_DURATION_MS,
              useNativeDriver: false,
            }),
          ]).start();
        }
      }
    },
    [headerProgress, headerHeightProgress],
  );

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelsHeader
          searchQuery={c.searchQuery}
          setSearchQuery={c.setSearchQuery}
          onCancel={c.clearSearch}
          onProfilePress={handleProfilePress}
          headerProgress={headerProgress}
          headerHeightProgress={headerHeightProgress}
        />
      ),
    });
  }, [
    navigation,
    headerProgress,
    headerHeightProgress,
    c.searchQuery,
    c.setSearchQuery,
    c.clearSearch,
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

  return (
    <View style={styles.container}>
      {showEmptyFilterState || showNoChannelsState ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            {showEmptyFilterState ? 'Результатов нет' : 'Каналов пока нет'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={c.displayChannels}
          refreshControl={
            <RefreshControl refreshing={c.channelsLoading} onRefresh={c.refetchChannels} />
          }
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: spacing.xl + safeBottomInset },
          ]}
          onScroll={handleScroll}
          scrollEventThrottle={8}
          renderItem={({ item }) => (
            <ChannelCard
              channelName={item.channelName}
              variant={item.variant}
              avatarBorderRadius={item.avatarBorderRadius}
              unreadCount={item.unreadCount}
              onPress={() => handleOpenChannel(item)}
              onAvatarPress={() => handleChannelInfoPress(item.id)}
              avatarLoading={false}
            />
          )}
        />
      )}
    </View>
  );
}
