/** @format */

import 'dayjs/locale/ru';
import dayjs from 'dayjs';

dayjs.locale('ru');

import React, { useState, useEffect, Component } from 'react';
import { View, ActivityIndicator, ScrollView, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SystemBars } from 'react-native-edge-to-edge';
import { observer } from 'mobx-react-lite';
import { getAnalytics, logEvent } from '@react-native-firebase/analytics';
import { getCrashlytics, recordError } from '@react-native-firebase/crashlytics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authStore } from '@stores';
import {
  RootStack,
  navigationRef,
  tryNavigatePendingChannel,
  routePushChannelId,
  navigateToChannelFromNotification,
  navigateToReportsChannelFromNotification,
} from '@navigation';
import { QueryProvider, queryClient } from '@query';
import { hideSplash } from 'react-native-splash-view';
import { logRuntimeEnvDiagnostic } from './src/diagnostics/runtimeEnvDiagnostic';
import { Text } from '@components/Text';
import { Button } from '@components/Button';
import { FcmProvider, useFcmContext } from '@contexts/FcmContext';
import { deviceSave, deviceUpdate } from '@api';

/** Dark status bar app-wide; overrides via SystemBars.pushStackEntry. */
const APP_SYSTEM_BARS = <SystemBars style="dark" />;

const LAST_PUSH_OPENED_DATA_STORAGE_KEY = '@push-open-alert/last-opened-data-json';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class CrashlyticsErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    this.setState({ error });
    recordError(getCrashlytics(), error);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const err = this.state.error;
      const title = err
        ? `${err.name}: ${err.message}`
        : 'No error details.';
      const stackText = err?.stack ?? '';
      return (
        <View style={errorBoundaryStyles.container}>
          <Text style={errorBoundaryStyles.title} numberOfLines={3}>
            {title}
          </Text>
          <ScrollView
            style={errorBoundaryStyles.scroll}
            contentContainerStyle={errorBoundaryStyles.scrollContent}
          >
            <Text style={errorBoundaryStyles.stack}>
              {stackText || '—'}
            </Text>
          </ScrollView>
          <Button title="Назад" onPress={this.reset} variant="primary" />
        </View>
      );
    }
    return this.props.children;
  }
}

const errorBoundaryStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  stack: {
    fontFamily: undefined,
    fontSize: 12,
  },
});

const AppNavigator = observer(function AppNavigator() {
  const isAuthenticated = authStore.isAuthenticated;
  const initialRouteName = isAuthenticated ? 'Channels' : 'Auth';
  const navigatorKey = isAuthenticated ? 'authenticated' : 'anonymous';

  return (
    <RootStack initialRouteName={initialRouteName} navigatorKey={navigatorKey} />
  );
});

function parseChannelIdFromNotification(message: { data?: Record<string, unknown> | undefined }): string | null {
  const raw = message.data?.channel_id;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    return trimmed === '' ? null : trimmed;
  }
  if (typeof raw === 'number') {
    const trimmed = String(raw).trim();
    return trimmed === '' ? null : trimmed;
  }
  return null;
}

const FcmEffects = observer(function FcmEffects() {
  const {
    token,
    setForegroundHandler,
    setNotificationOpenedHandler,
    requestPermission,
    permissionStatus,
  } = useFcmContext();
  const isAuthenticated = authStore.isAuthenticated;

  useEffect(() => {
    if (Platform.OS !== 'ios' || !isAuthenticated) return;
    if (permissionStatus !== 'not-determined') return;
    requestPermission().catch(() => {});
  }, [isAuthenticated, permissionStatus, requestPermission]);

  useEffect(() => {
    setNotificationOpenedHandler((message) => {
      const cleanedData: Record<string, string> = {};
      const raw = message.data ?? {};
      for (const [key, value] of Object.entries(raw)) {
        if (typeof value === 'string') cleanedData[key] = value;
      }

      const dataJson = JSON.stringify(cleanedData, null, 2);
      AsyncStorage.setItem(LAST_PUSH_OPENED_DATA_STORAGE_KEY, dataJson).catch(() => {});
      // Debug-only: keep last opened payload for local inspection (do not show UI alert).

      const channelId = parseChannelIdFromNotification(message);
      if (channelId == null) return;
      if (!authStore.isAuthenticated) return;
      routePushChannelId(
        channelId,
        queryClient,
        navigateToChannelFromNotification,
        navigateToReportsChannelFromNotification,
      ).catch(() => {});
    });
    setForegroundHandler(() => {});
  }, [setNotificationOpenedHandler, setForegroundHandler]);

  useEffect(() => {
    if (!isAuthenticated || !token) return;
    const platform = Platform.OS === 'ios' ? 'ios' : 'android';
    const deviceId = authStore.deviceId;
    if (deviceId != null) {
      deviceUpdate(deviceId, platform, token).catch(() => {});
    } else {
      deviceSave(platform, token)
        .then((id) => {
          if (id > 0) authStore.setDeviceId(id);
        })
        .catch(() => {});
    }
  }, [token, isAuthenticated]);

  return null;
});

function App() {
  const [rehydrated, setRehydrated] = useState(false);

  useEffect(() => {
    if (!__DEV__) return;
    (globalThis as any).__authStore = authStore;
  }, []);

  useEffect(() => {
    authStore.hydrationPromise.then(() => {
      setRehydrated(true);
      setTimeout(() => {
        hideSplash();        
      }, 2000);
    });
  }, []);

  useEffect(() => {
    logEvent(getAnalytics(), 'app_open');
  }, []);

  useEffect(() => {
    if (!rehydrated) return;
    logRuntimeEnvDiagnostic();
  }, [rehydrated]);

  return (
    <>
      {APP_SYSTEM_BARS}
      <CrashlyticsErrorBoundary>
        {!rehydrated ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        ) : (
          <FcmProvider>
            <FcmEffects />
            <SafeAreaProvider>
              <QueryProvider>
                <NavigationContainer ref={navigationRef} onReady={tryNavigatePendingChannel}>
                  <AppNavigator />
                </NavigationContainer>
              </QueryProvider>
            </SafeAreaProvider>
          </FcmProvider>
        )}
      </CrashlyticsErrorBoundary>
    </>
  );
}

export default App;
