import { useState, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { MOCK_CHANNELS, filterChannels } from '@screens/Channels/channelList';
import type { ChannelItem } from '@screens/Channels/channelList';

type ChannelSearchNavProp = NativeStackNavigationProp<RootStackParamList, 'ChannelSearch'>;

export interface ChannelSearchController {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filteredChannels: ChannelItem[];
  goBack: () => void;
  openChannel: (id: string) => void;
}

export function useChannelSearchController(): ChannelSearchController {
  const navigation = useNavigation<ChannelSearchNavProp>();

  const [searchQuery, setSearchQueryState] = useState('');

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value);
  }, []);

  const filteredChannels = useMemo(
    () => filterChannels(MOCK_CHANNELS, searchQuery),
    [searchQuery],
  );

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const openChannel = useCallback(
    (id: string) => {
      navigation.navigate('ChannelDetail', { channelId: id });
    },
    [navigation],
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredChannels,
    goBack,
    openChannel,
  };
}
