import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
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
import { styles } from './ChannelsScreen.styles';

const SHOW_SEARCH_THRESHOLD_PX = 40;
const HIDE_SEARCH_THRESHOLD_PX = 16;

type ChannelsNavProp = NativeStackNavigationProp<RootStackParamList, 'Channels'>;

export function ChannelsScreen() {
  const navigation = useNavigation<ChannelsNavProp>();
  const c = useChannelsController();
  const [showSearchInHeader, setShowSearchInHeader] = useState(false);

  const handleOpenChannel = useCallback(
    (item: DisplayChannelItem) => {
      c.openChannel(item.id);
      if (item.variant === 'reporting') {
        navigation.navigate('ChannelInfo', { channelId: item.id });
      } else {
        navigation.navigate('ChannelDetail', { channelId: item.id });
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

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    setShowSearchInHeader(prev => {
      if (prev) {
        return y > HIDE_SEARCH_THRESHOLD_PX;
      }

      return y > SHOW_SEARCH_THRESHOLD_PX;
    });
  }, []);

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelsHeader
          onSearchPress={handleSearchPress}
          onProfilePress={handleProfilePress}
          showSearchRow={showSearchInHeader}
        />
      ),
    });
  }, [navigation, handleSearchPress, handleProfilePress, showSearchInHeader]);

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
        scrollEventThrottle={16}
        onScroll={handleScroll}
        renderItem={({ item }) => (
          <ChannelCard
            channelName={item.channelName}
            locationName={item.locationName}
            previewText={item.previewText}
            time={item.time}
            variant={item.variant}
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
