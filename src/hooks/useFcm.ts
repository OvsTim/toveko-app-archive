/**
 * FCM token is exposed as `token`; send it to your backend when it changes (e.g. after
 * requestPermission or when onTokenRefresh fires) so the server can target push notifications.
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';
import { getApp } from '@react-native-firebase/app';
import {
  getMessaging,
  getToken,
  onTokenRefresh,
  onMessage,
  onNotificationOpenedApp,
  getInitialNotification,
  requestPermission as requestMessagingPermission,
  hasPermission,
  registerDeviceForRemoteMessages,
} from '@react-native-firebase/messaging';
import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

const messagingInstance = () => getMessaging(getApp());

async function requestAndroidNotificationPermission(): Promise<boolean> {
  if (Platform.OS !== 'android' || (Platform.Version as number) < 33) {
    return true;
  }
  try {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  } catch {
    return false;
  }
}

export type FcmPermissionStatus =
  | 'not-determined'
  | 'denied'
  | 'authorized'
  | 'provisional'
  | 'ephemeral';

function mapAuthorizationStatus(status: number): FcmPermissionStatus {
  switch (status) {
    case 0:
      return 'denied';
    case 1:
      return 'authorized';
    case 2:
      return 'provisional';
    case 3:
      return 'ephemeral';
    default:
      return 'not-determined';
  }
}

export interface UseFcmReturn {
  token: string | null;
  permissionStatus: FcmPermissionStatus;
  requestPermission: () => Promise<boolean>;
  setForegroundHandler: (cb: ((message: FirebaseMessagingTypes.RemoteMessage) => void) | null) => void;
  setNotificationOpenedHandler: (
    cb: ((message: FirebaseMessagingTypes.RemoteMessage) => void) | null
  ) => void;
}

async function resolveToken(): Promise<string | null> {
  try {
    const t = await getToken(messagingInstance());
    return t ?? null;
  } catch {
    return null;
  }
}

async function resolvePermissionStatus(): Promise<FcmPermissionStatus> {
  if (Platform.OS !== 'ios') {
    return 'authorized';
  }
  try {
    const authStatus = await hasPermission(messagingInstance());
    return mapAuthorizationStatus(authStatus as number);
  } catch {
    return 'denied';
  }
}

export function useFcm(): UseFcmReturn {
  const [token, setToken] = useState<string | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<FcmPermissionStatus>('not-determined');
  const foregroundHandlerRef = useRef<((message: FirebaseMessagingTypes.RemoteMessage) => void) | null>(null);
  const openedHandlerRef = useRef<((message: FirebaseMessagingTypes.RemoteMessage) => void) | null>(null);
  const queuedOpenedMessageRef = useRef<FirebaseMessagingTypes.RemoteMessage | null>(null);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (Platform.OS === 'android') {
      const granted = await requestAndroidNotificationPermission();
      setPermissionStatus(granted ? 'authorized' : 'denied');
      if (granted) {
        const t = await resolveToken();
        setToken(t);
      }
      return granted;
    }
    try {
      const status = await requestMessagingPermission(messagingInstance());
      const mapped = mapAuthorizationStatus(status as number);
      setPermissionStatus(mapped);
      const granted = mapped === 'authorized' || mapped === 'provisional' || mapped === 'ephemeral';
      if (granted) {
        const t = await resolveToken();
        setToken(t);
      }
      return granted;
    } catch {
      setPermissionStatus('denied');
      return false;
    }
  }, []);

  const setForegroundHandler = useCallback(
    (cb: ((message: FirebaseMessagingTypes.RemoteMessage) => void) | null) => {
      foregroundHandlerRef.current = cb;
    },
    []
  );

  const setNotificationOpenedHandler = useCallback(
    (cb: ((message: FirebaseMessagingTypes.RemoteMessage) => void) | null) => {
      openedHandlerRef.current = cb;

      // Cold-start can resolve `getInitialNotification` before `FcmEffects` registers the opened handler.
      // If we queued a message, deliver it immediately once the handler becomes available.
      if (cb != null && queuedOpenedMessageRef.current != null) {
        const queued = queuedOpenedMessageRef.current;
        queuedOpenedMessageRef.current = null;
        cb(queued);
      }
    },
    []
  );

  useEffect(() => {
    let unsubscribeToken: (() => void) | undefined;
    let unsubscribeMessage: (() => void) | undefined;
    let unsubscribeOpened: (() => void) | undefined;
    const messaging = messagingInstance();

    const run = async () => {
      if (Platform.OS === 'ios') {
        const status = await resolvePermissionStatus();
        setPermissionStatus(status);
        await registerDeviceForRemoteMessages(messaging);
      }
      // Android: do not auto-request permission; Channels screen will request.

      const t = await resolveToken();
      setToken(t);

      unsubscribeToken = onTokenRefresh(messaging, (newToken) => {
        setToken(newToken);
      });

      unsubscribeMessage = onMessage(messaging, (message) => {
        foregroundHandlerRef.current?.(message);
      });

      unsubscribeOpened = onNotificationOpenedApp(messaging, (message) => {
        if (openedHandlerRef.current != null) {
          openedHandlerRef.current(message);
        } else {
          queuedOpenedMessageRef.current = message;
        }
      });

      const initial = await getInitialNotification(messaging);
      if (initial) {
        if (openedHandlerRef.current != null) {
          openedHandlerRef.current(initial);
        } else {
          queuedOpenedMessageRef.current = initial;
        }
      }
    };

    run();

    return () => {
      unsubscribeToken?.();
      unsubscribeMessage?.();
      unsubscribeOpened?.();
    };
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    const ok =
      permissionStatus === 'authorized' ||
      permissionStatus === 'provisional' ||
      permissionStatus === 'ephemeral';
    if (!ok || token != null) return;
    let cancelled = false;
    (async () => {
      const t = await resolveToken();
      if (!cancelled && t != null) setToken(t);
    })().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [permissionStatus, token]);

  useEffect(() => {
    if (token != null) {
      console.log('[FCM] token', token);
    }
  }, [token]);

  return {
    token,
    permissionStatus,
    requestPermission,
    setForegroundHandler,
    setNotificationOpenedHandler,
  };
}
