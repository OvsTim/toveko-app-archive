import { useState, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation/types';
import { useChannelsList } from '@query';
import { filterChannels } from '@screens/Channels/channelList';
import type { DisplayChannelItem } from '@screens/Channels/useChannelsController';
import type { ChannelItem } from '@api/types/channel';
import { formatChannelTime } from '../../utils/formatChannelTime';

type ChannelSearchNavProp = NativeStackNavigationProp<RootStackParamList, 'ChannelSearch'>;

function channelTypeToVariant(channelType: number): 'simple' | 'multi' | 'reporting' {
  if (channelType === 2) return 'multi';
  if (channelType === 3) return 'reporting';
  return 'simple';
}

function avatarBorderRadiusForChannelType(channelType: number): number | undefined {
  return channelType === 2 ? 18 : undefined;
}

function mapApiChannelToDisplay(c: ChannelItem): DisplayChannelItem {
  return {
    id: String(c.id),
    channelName: c.name,
    locationName: undefined,
    previewText: c.description?.slice(0, 60) ?? '',
    time: formatChannelTime(c.updatedAt ?? ''),
    variant: channelTypeToVariant(c.channelType),
    avatarBorderRadius: avatarBorderRadiusForChannelType(c.channelType),
    unreadCount: undefined,
    isSelected: false,
  };
}

export interface ChannelSearchController {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filteredChannels: DisplayChannelItem[];
  channelsLoading: boolean;
  channelsError: Error | null;
  refetchChannels: () => void;
  goBack: () => void;
  openChannel: (item: DisplayChannelItem) => void;
}

export function useChannelSearchController(): ChannelSearchController {
  const navigation = useNavigation<ChannelSearchNavProp>();
  const { data, isLoading, error, refetch } = useChannelsList();
  const [searchQuery, setSearchQueryState] = useState('');

  const channels = useMemo(
    () => (data ? data.map(mapApiChannelToDisplay) : []),
    [data],
  );

  const filteredChannels = useMemo(
    () => filterChannels(channels, searchQuery),
    [channels, searchQuery],
  );

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value);
  }, []);

  const refetchChannels = useCallback(() => refetch(), [refetch]);

  const goBack = useCallback(() => navigation.goBack(), [navigation]);

  const openChannel = useCallback(
    (item: DisplayChannelItem) => {
      if (item.variant === 'reporting') {
        navigation.navigate('ChannelInfo', { channelId: item.id });
      } else {
        navigation.navigate('ChannelDetail', {
          channelId: item.id,
          avatarBorderRadius: item.avatarBorderRadius,
        });
      }
    },
    [navigation],
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredChannels,
    channelsLoading: isLoading,
    channelsError: error ?? null,
    refetchChannels,
    goBack,
    openChannel,
  };
}
