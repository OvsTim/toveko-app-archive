import React, { useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
  ActivityIndicator,
  Modal,
  Pressable,
  RefreshControl,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { Text as AppText } from '@components/Text';
import { Button } from '@components/Button';
import { ChannelCard } from '@components/ChannelCard';
import { ChannelsHeader } from './ChannelsHeader';
import { useChannelsController, type DisplayChannelItem } from './useChannelsController';
import { useDelayedScrollExpandCollapse } from '@hooks/useDelayedScrollExpandCollapse';
import { styles } from './ChannelsScreen.styles';

const NO_VIEWER_APP_MESSAGE =
  'На вашем устройстве отсутствует приложение для открытия данного файла';

/** Scroll distance (px) over which the header collapses from fully expanded to fully collapsed (animation). */
const HEADER_COLLAPSE_RANGE_PX = 36;
/** Hysteresis for search row state: expand when y <= 20, collapse when y >= 40; 1 s delay before commit. */
const SEARCH_EXPAND_THRESHOLD_PX = 20;
const SEARCH_COLLAPSE_THRESHOLD_PX = 40;
const SEARCH_COMMIT_DELAY_MS = 1000;
/** Backward jumps larger than this (px) are ignored to avoid layout-induced flicker on Android. */
const SCROLL_BACKWARD_IGNORE_THRESHOLD_PX = 15;
/** Scroll > 0 → collapse; scroll returned to 0 → expand. Use 1 px so "at 0" has a small band and we don't flip on noise. */
const HEADER_AT_TOP_THRESHOLD_PX = 1;
const HEADER_TRANSITION_DURATION_MS = 200;

type ChannelsNavProp = NativeStackNavigationProp<RootStackParamList, 'Channels'>;

export function ChannelsScreen() {
  const navigation = useNavigation<ChannelsNavProp>();
  const c = useChannelsController();
  const scrollYRef = useRef(0);
  const headerProgress = useRef(new Animated.Value(1)).current;
  const headerHeightProgress = useRef(new Animated.Value(1)).current;
  const headerTargetRef = useRef(1);
  const [, handleSearchScrollY] = useDelayedScrollExpandCollapse({
    expandThreshold: SEARCH_EXPAND_THRESHOLD_PX,
    collapseThreshold: SEARCH_COLLAPSE_THRESHOLD_PX,
    commitDelayMs: SEARCH_COMMIT_DELAY_MS,
  });

  const handleOpenChannel = useCallback(
    (item: DisplayChannelItem) => {
      c.openChannel(item.id);
      if (item.variant === 'reporting') {
        c.openReportingChannel(item.id);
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
      const prev = scrollYRef.current;
      const ignore = SCROLL_BACKWARD_IGNORE_THRESHOLD_PX;
      const y = raw >= prev - ignore ? raw : prev;
      scrollYRef.current = y;
      handleSearchScrollY(y);

      // Use raw for at-top so scroll-to-top always re-expands the header (clamped y can stay > 0 on fast backward scroll).
      const atTop = raw < HEADER_AT_TOP_THRESHOLD_PX;
      const t = atTop ? 1 : 0;
      if (t !== headerTargetRef.current) {
        headerTargetRef.current = t;
        Animated.parallel([
          Animated.timing(headerProgress, {
            toValue: t,
            duration: HEADER_TRANSITION_DURATION_MS,
            useNativeDriver: true,
          }),
          Animated.timing(headerHeightProgress, {
            toValue: t,
            duration: HEADER_TRANSITION_DURATION_MS,
            useNativeDriver: false,
          }),
        ]).start();
      }
    },
    [headerProgress, headerHeightProgress, handleSearchScrollY],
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

  return (
    <View style={styles.container}>
      <Modal
        visible={c.noViewerAppModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={c.hideNoViewerAppModal}
      >
        <Pressable style={styles.modalBackdrop} onPress={c.hideNoViewerAppModal}>
          <Pressable
            style={styles.modalCard}
            onPress={(e) => e.stopPropagation()}
          >
            <AppText variant="body" style={styles.modalBody}>
              {NO_VIEWER_APP_MESSAGE}
            </AppText>
            <Button
              title="ОК"
              variant="primary"
              onPress={c.hideNoViewerAppModal}
              containerStyle={styles.modalButton}
            />
          </Pressable>
        </Pressable>
      </Modal>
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
              avatarLoading={item.id === c.loadingChannelId}
            />
          )}
        />
      )}
    </View>
  );
}
