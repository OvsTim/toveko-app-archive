import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useChannelsList } from '@query';
import { useFcmContext } from '@contexts/FcmContext';
import type { ChannelItem } from '@api/types/channel';
import { formatChannelTime } from '../../utils/formatChannelTime';
import { filterChannels } from './channelList';

/** Type 1 & 3 = circle; type 2 = borderRadius 18. */
function avatarBorderRadiusForChannelType(channelType: number): number | undefined {
  return channelType === 2 ? 18 : undefined;
}

export type DisplayChannelItem = {
  id: string;
  channelName: string;
  locationName?: string;
  previewText?: string;
  time: string;
  variant: 'simple' | 'multi' | 'reporting';
  /** Avatar shape: undefined = circle, 18 = rounded rect (channel type 2). */
  avatarBorderRadius?: number;
  unreadCount?: number;
  isSelected?: boolean;
};

function channelTypeToVariant(channelType: number): 'simple' | 'multi' | 'reporting' {
  if (channelType === 2) return 'multi';
  if (channelType === 3) return 'reporting';
  return 'simple';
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
    unreadCount: c.unreadCount,
    isSelected: false,
  };
}

export interface ChannelsController {
  channels: DisplayChannelItem[];
  displayChannels: DisplayChannelItem[];
  isSearchMode: boolean;
  enterSearchMode: () => void;
  exitSearchMode: () => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  clearSearch: () => void;
  channelsLoading: boolean;
  channelsError: Error | null;
  refetchChannels: () => void;
  openProfile: () => void;
  openChannel: (id: string) => void;
}

export function useChannelsController(): ChannelsController {
  const { data, isLoading, error, refetch } = useChannelsList();
  const { requestPermission, permissionStatus } = useFcmContext();
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchQuery, setSearchQueryState] = useState('');
  const previousStateRef = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    if (permissionStatus === 'not-determined') {
      requestPermission();
    }
  }, [permissionStatus, requestPermission]);

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      const previousState = previousStateRef.current;
      const becameActive =
        (previousState === 'background' || previousState === 'inactive') &&
        nextState === 'active';

      previousStateRef.current = nextState;
      if (becameActive) {
        refetch();
      }
    });

    return () => subscription.remove();
  }, [refetch]);

  const channels = useMemo(
    () => (data ? data.filter((c) => c.active).map(mapApiChannelToDisplay) : []),
    [data],
  );

  const displayChannels = useMemo(
    () => filterChannels(channels, searchQuery),
    [channels, searchQuery],
  );

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value);
  }, []);

  const enterSearchMode = useCallback(() => {
    setIsSearchMode(true);
  }, []);

  const exitSearchMode = useCallback(() => {
    setIsSearchMode(false);
    setSearchQueryState('');
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQueryState('');
  }, []);

  const refetchChannels = useCallback(() => {
    refetch();
  }, [refetch]);

  const openProfile = useCallback(() => {}, []);
  const openChannel = useCallback((_id: string) => {}, []);

  return {
    channels,
    displayChannels,
    isSearchMode,
    enterSearchMode,
    exitSearchMode,
    searchQuery,
    setSearchQuery,
    clearSearch,
    channelsLoading: isLoading,
    channelsError: error ?? null,
    refetchChannels,
    openProfile,
    openChannel,
  };
}
