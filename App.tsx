/** @format */

import React, { useState, useEffect, Component } from 'react';
import { View, ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SystemBars } from 'react-native-edge-to-edge';
import { observer } from 'mobx-react-lite';
import { getAnalytics, logEvent } from '@react-native-firebase/analytics';
import { getCrashlytics, recordError } from '@react-native-firebase/crashlytics';
import { authStore } from '@stores';
import { RootStack } from '@navigation';
import { QueryProvider } from '@query';
import { hideSplash } from 'react-native-splash-view';
import { Text } from '@components/Text';
import { Button } from '@components/Button';
import { useFcm } from '@hooks/useFcm';

/** Dark status bar app-wide; overrides via SystemBars.pushStackEntry. */
const APP_SYSTEM_BARS = <SystemBars style="dark" />;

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

function App() {
  const [rehydrated, setRehydrated] = useState(false);
  const fcm = useFcm();

  useEffect(() => {
    authStore.hydrationPromise.then(() => {
      setRehydrated(true);
      hideSplash();
    });
  }, []);

  useEffect(() => {
    logEvent(getAnalytics(), 'app_open');
  }, []);

  useEffect(() => {
    fcm.setNotificationOpenedHandler(() => {});
    fcm.setForegroundHandler(() => {});
  }, [fcm.setNotificationOpenedHandler, fcm.setForegroundHandler]);

  useEffect(() => {
    if (fcm.token) {
      console.log('[FCM] token:', fcm.token);
    }
  }, [fcm.token]);

  return (
    <>
      {APP_SYSTEM_BARS}
      <CrashlyticsErrorBoundary>
        {!rehydrated ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        ) : (
          <SafeAreaProvider>
            <QueryProvider>
              <NavigationContainer>
                <AppNavigator />
              </NavigationContainer>
            </QueryProvider>
          </SafeAreaProvider>
        )}
      </CrashlyticsErrorBoundary>
    </>
  );
}

export default App;
