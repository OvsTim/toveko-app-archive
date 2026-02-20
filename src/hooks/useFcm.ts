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
        let status = await resolvePermissionStatus();
        setPermissionStatus(status);
        if (status === 'not-determined') {
          const newStatus = await requestMessagingPermission(messaging);
          status = mapAuthorizationStatus(newStatus as number);
          setPermissionStatus(status);
        }
        await registerDeviceForRemoteMessages(messaging);
      } else {
        await requestAndroidNotificationPermission();
        setPermissionStatus('authorized');
      }

      const t = await resolveToken();
      setToken(t);

      unsubscribeToken = onTokenRefresh(messaging, (newToken) => {
        setToken(newToken);
      });

      unsubscribeMessage = onMessage(messaging, (message) => {
        foregroundHandlerRef.current?.(message);
      });

      unsubscribeOpened = onNotificationOpenedApp(messaging, (message) => {
        openedHandlerRef.current?.(message);
      });

      const initial = await getInitialNotification(messaging);
      if (initial) {
        openedHandlerRef.current?.(initial);
      }
    };

    run();

    return () => {
      unsubscribeToken?.();
      unsubscribeMessage?.();
      unsubscribeOpened?.();
    };
  }, []);

  return {
    token,
    permissionStatus,
    requestPermission,
    setForegroundHandler,
    setNotificationOpenedHandler,
  };
}
