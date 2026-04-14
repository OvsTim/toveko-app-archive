import { createNavigationContainerRef, CommonActions } from '@react-navigation/native';
import { authStore } from '@stores';
import { queryClient } from '@query';
import { routePushChannelId } from './routePushChannel';

export const navigationRef = createNavigationContainerRef();

let pendingChannelIdFromNotification: string | null = null;
let pendingNavigateRetryTimeout: ReturnType<typeof setTimeout> | null = null;
let pendingNavigateRetryAttempts = 0;

function schedulePendingNavigateRetry(): void {
  if (pendingNavigateRetryTimeout != null) return;

  const attempt = () => {
    pendingNavigateRetryAttempts += 1;
    tryNavigatePendingChannel();

    // Success path: pending navigation has been cleared.
    if (pendingChannelIdFromNotification == null) {
      pendingNavigateRetryAttempts = 0;
      pendingNavigateRetryTimeout = null;
      return;
    }

    // Give up eventually to avoid a runaway retry loop.
    if (pendingNavigateRetryAttempts >= 10) {
      pendingNavigateRetryAttempts = 0;
      pendingNavigateRetryTimeout = null;
      return;
    }

    pendingNavigateRetryTimeout = setTimeout(attempt, 100);
  };

  pendingNavigateRetryTimeout = setTimeout(attempt, 100);
}

export function resetRootToAuth(): void {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Auth' }] }),
    );
  }
}

export function resetRootToChannels(): void {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Channels' }] }),
    );
  }
}

export function navigateToChannelFromNotification(channelId: string, listUnreadCount?: number): void {
  if (!authStore.isAuthenticated) return;
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({
        name: 'ChannelDetail',
        params: {
          channelId,
          entrySource: 'notification',
          ...(listUnreadCount != null && Number.isFinite(listUnreadCount)
            ? { listUnreadCount: Math.max(0, Math.floor(listUnreadCount)) }
            : {}),
        },
      }),
    );
  } else {
    pendingChannelIdFromNotification = channelId;
    schedulePendingNavigateRetry();
  }
}

export function navigateToReportsChannelFromNotification(channelId: string): void {
  if (!authStore.isAuthenticated) return;
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({ name: 'ReportsChannelDetail', params: { channelId } }),
    );
  } else {
    pendingChannelIdFromNotification = channelId;
    schedulePendingNavigateRetry();
  }
}

export function tryNavigatePendingChannel(): void {
  if (!authStore.isAuthenticated || pendingChannelIdFromNotification == null) {
    pendingChannelIdFromNotification = null;
    return;
  }
  if (!navigationRef.isReady()) return;
  const id = pendingChannelIdFromNotification;
  pendingChannelIdFromNotification = null;
  routePushChannelId(
    id,
    queryClient,
    navigateToChannelFromNotification,
    navigateToReportsChannelFromNotification,
  ).catch(() => {});
}
