import { useCallback, useEffect, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { CachesDirectoryPath, writeFile } from '@dr.pogodin/react-native-fs';
import { viewDocument } from '@react-native-documents/viewer';
import { useChannelsList } from '@query';
import { useFcmContext } from '@contexts/FcmContext';
import { reportStandardXlsx } from '@api/reports';
import type { ChannelItem } from '@api/types/channel';
import { formatChannelTime } from '../../utils/formatChannelTime';
import { filterChannels } from './channelList';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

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
  displayChannels: DisplayChannelItem[];
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  clearSearch: () => void;
  channelsLoading: boolean;
  channelsError: Error | null;
  refetchChannels: () => void;
  openProfile: () => void;
  openChannel: (id: string) => void;
  /** Channel id for which report is loading, or null. Only that card shows the spinner. */
  loadingChannelId: string | null;
  openReportingChannel: (channelId: string) => void;
  noViewerAppModalVisible: boolean;
  hideNoViewerAppModal: () => void;
}

export function useChannelsController(): ChannelsController {
  const { data, isLoading, error, refetch } = useChannelsList();
  const { requestPermission, permissionStatus } = useFcmContext();
  const [searchQuery, setSearchQueryState] = useState('');
  const [loadingChannelId, setLoadingChannelId] = useState<string | null>(null);
  const [noViewerAppModalVisible, setNoViewerAppModalVisible] = useState(false);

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

  const channels = useMemo(
    () => (data ? data.map(mapApiChannelToDisplay) : []),
    [data],
  );

  const displayChannels = useMemo(
    () => filterChannels(channels, searchQuery),
    [channels, searchQuery],
  );

  const setSearchQuery = useCallback((value: string) => {
    setSearchQueryState(value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQueryState('');
  }, []);

  const refetchChannels = useCallback(() => {
    refetch();
  }, [refetch]);

  const openProfile = useCallback(() => {}, []);
  const openChannel = useCallback((_id: string) => {}, []);

  const hideNoViewerAppModal = useCallback(() => setNoViewerAppModalVisible(false), []);

  const openReportingChannel = useCallback(async (channelId: string) => {
    if (loadingChannelId != null) return;
    setLoadingChannelId(channelId);
    try {
      const buffer = await reportStandardXlsx();
      const base64 = arrayBufferToBase64(buffer);
      const path = `${CachesDirectoryPath}/standard_report_${Date.now()}.xlsx`;
      await writeFile(path, base64, 'base64');
      const uri = (path.startsWith('/') ? 'file://' : 'file:///') + path;
      await viewDocument({ uri, mimeType: XLSX_MIME });
    } catch (e) {
      console.error(e);
      setNoViewerAppModalVisible(true);
    } finally {
      setLoadingChannelId(null);
    }
  }, [loadingChannelId]);

  return {
    channels,
    displayChannels,
    searchQuery,
    setSearchQuery,
    clearSearch,
    channelsLoading: isLoading,
    channelsError: error ?? null,
    refetchChannels,
    openProfile,
    openChannel,
    loadingChannelId,
    openReportingChannel,
    noViewerAppModalVisible,
    hideNoViewerAppModal,
  };
}
