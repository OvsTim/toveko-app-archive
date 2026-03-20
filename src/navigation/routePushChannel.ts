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
  navigateReview: (id: string) => void,
  navigateReporting: (id: string) => void,
): void {
  const channel = findChannel(channels, channelId);
  // Fallback behavior:
  // - If we can't resolve `channelType`, still navigate to the main channel screen
  //   instead of becoming a silent no-op.
  // - Reporting channels (type 3) stay routed to `ReportsChannelDetail`.
  if (!channel) {
    navigateReview(channelId);
    return;
  }

  const type = channel.channelType;
  if (type === REPORTING_CHANNEL_TYPE) {
    navigateReporting(channelId);
    return;
  }

  // Types 1 & 2 are review channels; any other unknown type defaults to review UI.
  navigateReview(channelId);
}

/**
 * Resolve push channel id against channels cache; refetch if missing, then route by channelType.
 * Review (1 or 2) → navigate; reporting (3) → navigate; if unknown or missing after refetch → fall back to review UI.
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

  // Cold start can open the app before the `Channels` screen mounts its query,
  // leaving nothing in cache. Fetch directly so we can still resolve `channelType`.
  try {
    const fresh = await queryClient.fetchQuery({
      queryKey: queryKeys.channels.all,
      queryFn: channelsList,
    });
    routeFromChannels(fresh, channelId, navigateReview, navigateReporting);
  } catch {
    // If channel list resolution fails (e.g. network/auth timing), still try the default
    // destination so we don't become a silent no-op.
    navigateReview(channelId);
  }
}
