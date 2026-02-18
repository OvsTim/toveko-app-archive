/** @format */

import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SystemBars } from 'react-native-edge-to-edge';
import { observer } from 'mobx-react-lite';
import { authStore } from '@stores';
import { RootStack } from '@navigation';
import { hideSplash } from 'react-native-splash-view';

/** Dark status bar app-wide; overrides via SystemBars.pushStackEntry. */
const APP_SYSTEM_BARS = <SystemBars style="dark" />;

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

  useEffect(() => {
    authStore.hydrationPromise.then(() => {
      setRehydrated(true);
      hideSplash();
    });
  }, []);

  return (
    <>
      {APP_SYSTEM_BARS}
      {!rehydrated ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <SafeAreaProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      )}
    </>
  );
}

export default App;
