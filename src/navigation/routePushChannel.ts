import type { QueryClient } from '@tanstack/react-query';
import { channelsList } from '@api';
import { queryKeys } from '@query';
import type { ChannelItem } from '@api/types/channel';

const REVIEW_CHANNEL_TYPES = [1, 2];
const REPORTING_CHANNEL_TYPE = 3;

function findChannel(channels: ChannelItem[] | undefined, channelId: string): ChannelItem | null {
  if (!channels?.length) return null;
  return channels.find((c) => String(c.id) === channelId) ?? null;
}

function routeFromChannels(
  channels: ChannelItem[] | undefined,
  channelId: string,
  navigateReview: (id: string, listUnreadCount?: number) => void,
  navigateReporting: (id: string) => void,
): void {
  const channel = findChannel(channels, channelId);
  if (!channel) {
    return;
  }

  const type = channel.channelType;
  if (type === REPORTING_CHANNEL_TYPE) {
    navigateReporting(channelId);
    return;
  }

  if (REVIEW_CHANNEL_TYPES.includes(type)) {
    navigateReview(channelId, channel.unreadCount);
  }
}

/**
 * Resolve push channel id against a fresh channels list, then route by channelType.
 * Review (1 or 2) → navigate; reporting (3) → navigate; unknown/missing/error → no-op.
 */
export async function routePushChannelId(
  channelId: string,
  queryClient: QueryClient,
  navigateReview: (id: string, listUnreadCount?: number) => void,
  navigateReporting: (id: string) => void,
): Promise<void> {
  try {
    const fresh = await queryClient.fetchQuery({
      queryKey: queryKeys.channels.all,
      queryFn: channelsList,
    });
    routeFromChannels(fresh, channelId, navigateReview, navigateReporting);
  } catch {
    // Network/auth timing issues should not force a potentially wrong destination.
  }
}
