import React, { useEffect, useCallback } from 'react';
import { View, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { ChannelCard } from '@components/ChannelCard';
import { ChannelsHeader } from './ChannelsHeader';
import { useChannelsController } from './useChannelsController';
import { styles } from './ChannelsScreen.styles';

type ChannelsNavProp = NativeStackNavigationProp<RootStackParamList, 'Channels'>;

export function ChannelsScreen() {
  const navigation = useNavigation<ChannelsNavProp>();
  const c = useChannelsController();

  const handleOpenChannel = useCallback(
    (id: string) => {
      c.openChannel(id);
      navigation.navigate('ChannelDetail', { channelId: id });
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

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <ChannelsHeader
          onSearchPress={handleSearchPress}
          onProfilePress={handleProfilePress}
        />
      ),
    });
  }, [navigation, handleSearchPress, handleProfilePress]);

  return (
    <View style={styles.container}>
      <FlatList
        data={c.channels}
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
    </View>
  );
}
