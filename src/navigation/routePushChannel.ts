import type { QueryClient } from '@tanstack/react-query';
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
  navigateReview: (id: string) => void,
  navigateReporting: (id: string) => void,
): void {
  const channel = findChannel(channels, channelId);
  if (!channel) return;
  const type = channel.channelType;
  if (REVIEW_CHANNEL_TYPES.includes(type)) {
    navigateReview(channelId);
  } else if (type === REPORTING_CHANNEL_TYPE) {
    navigateReporting(channelId);
  }
}

/**
 * Resolve push channel id against channels cache; refetch if missing, then route by channelType.
 * Review (1 or 2) → navigate; reporting (3) → navigate; id not in list after refetch → no-op.
 */
export async function routePushChannelId(
  channelId: string,
  queryClient: QueryClient,
  navigateReview: (id: string) => void,
  navigateReporting: (id: string) => void,
): Promise<void> {
  const cached = queryClient.getQueryData<ChannelItem[]>(queryKeys.channels.all);
  const channel = findChannel(cached, channelId);
  if (channel != null) {
    routeFromChannels(cached, channelId, navigateReview, navigateReporting);
    return;
  }
  await queryClient.refetchQueries({ queryKey: queryKeys.channels.all });
  const fresh = queryClient.getQueryData<ChannelItem[]>(queryKeys.channels.all);
  routeFromChannels(fresh, channelId, navigateReview, navigateReporting);
}
