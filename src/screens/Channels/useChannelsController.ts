import { useCallback } from 'react';
import { MOCK_CHANNELS } from './channelList';
import type { ChannelItem } from './channelList';

export type { ChannelItem } from './channelList';

export interface ChannelsController {
  channels: ChannelItem[];
  openProfile: () => void;
  openChannel: (id: string) => void;
}

export function useChannelsController(): ChannelsController {
  const openProfile = useCallback(() => {
    // Nav handled in screen.
  }, []);

  const openChannel = useCallback((id: string) => {
    // Nav handled in screen.
  }, []);

  return {
    channels: MOCK_CHANNELS,
    openProfile,
    openChannel,
  };
}
