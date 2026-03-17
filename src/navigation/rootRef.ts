import { createNavigationContainerRef, CommonActions } from '@react-navigation/native';
import { authStore } from '@stores';

export const navigationRef = createNavigationContainerRef();

let pendingChannelIdFromNotification: string | null = null;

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

export function navigateToChannelFromNotification(channelId: string): void {
  if (!authStore.isAuthenticated) return;
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({ name: 'ChannelDetail', params: { channelId } }),
    );
  } else {
    pendingChannelIdFromNotification = channelId;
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
  navigationRef.dispatch(
    CommonActions.navigate({ name: 'ChannelDetail', params: { channelId: id } }),
  );
}
