import React, { createContext, useContext, useMemo } from 'react';
import { useFcm } from '@hooks/useFcm';
import type { FcmPermissionStatus } from '@hooks/useFcm';
import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

type FcmContextValue = {
  requestPermission: () => Promise<boolean>;
  permissionStatus: FcmPermissionStatus;
  token: string | null;
  setForegroundHandler: (cb: ((m: FirebaseMessagingTypes.RemoteMessage) => void) | null) => void;
  setNotificationOpenedHandler: (cb: ((m: FirebaseMessagingTypes.RemoteMessage) => void) | null) => void;
};

const FcmContext = createContext<FcmContextValue | null>(null);

export function FcmProvider({ children }: { children: React.ReactNode }) {
  const fcm = useFcm();
  const value = useMemo<FcmContextValue>(
    () => ({
      requestPermission: fcm.requestPermission,
      permissionStatus: fcm.permissionStatus,
      token: fcm.token,
      setForegroundHandler: fcm.setForegroundHandler,
      setNotificationOpenedHandler: fcm.setNotificationOpenedHandler,
    }),
    [
      fcm.requestPermission,
      fcm.permissionStatus,
      fcm.token,
      fcm.setForegroundHandler,
      fcm.setNotificationOpenedHandler,
    ],
  );
  return <FcmContext.Provider value={value}>{children}</FcmContext.Provider>;
}

export function useFcmContext(): FcmContextValue {
  const ctx = useContext(FcmContext);
  if (ctx == null) {
    throw new Error('useFcmContext must be used within FcmProvider');
  }
  return ctx;
}
