import { useCallback, useEffect, useMemo } from 'react';
import { useChannelsList } from '@query';
import { useFcmContext } from '@contexts/FcmContext';
import type { ChannelItem } from '@api/types/channel';
import { formatChannelTime } from '../../utils/formatChannelTime';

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
    unreadCount: undefined,
    isSelected: false,
  };
}

export interface ChannelsController {
  channels: DisplayChannelItem[];
  channelsLoading: boolean;
  channelsError: Error | null;
  refetchChannels: () => void;
  openProfile: () => void;
  openChannel: (id: string) => void;
}

export function useChannelsController(): ChannelsController {
  const { data, isLoading, error, refetch } = useChannelsList();
  const { requestPermission, permissionStatus } = useFcmContext();

  useEffect(() => {
    if (permissionStatus === 'not-determined') {
      requestPermission();
    }
  }, [permissionStatus, requestPermission]);

  const channels = useMemo(
    () => (data ? data.map(mapApiChannelToDisplay) : []),
    [data],
  );

  const refetchChannels = useCallback(() => {
    refetch();
  }, [refetch]);

  const openProfile = useCallback(() => {}, []);
  const openChannel = useCallback((_id: string) => {}, []);

  return {
    channels,
    channelsLoading: isLoading,
    channelsError: error ?? null,
    refetchChannels,
    openProfile,
    openChannel,
  };
}
