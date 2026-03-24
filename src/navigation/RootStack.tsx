import React from 'react';
import { Platform } from 'react-native';
import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import type { RootStackParamList } from '@navigation/types';
import { AuthScreen } from '@screens/Auth';
import { RegisterScreen, RegisterHeader } from '@screens/Register';
import { ChannelsScreen } from '@screens/Channels';
import { ProfileScreen, ProfileHeader } from '@screens/Profile';
import { DeleteAccountScreen, DeleteAccountHeader } from '@screens/DeleteAccount';
import { ChannelDetailScreen } from '@screens/ChannelDetail';
import { ChannelInfoScreen } from '@screens/ChannelInfo';
import { ReportsChannelDetailScreen } from '@screens/ReportsChannelDetail';

const Stack = createStackNavigator<RootStackParamList>();

export type RootStackProps = {
  initialRouteName: keyof RootStackParamList;
  navigatorKey?: string;
};

export function RootStack({ initialRouteName, navigatorKey }: RootStackProps) {
  const androidTransitionOptions =
    Platform.OS === 'android' ? { cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS } : {};

  return (
    <Stack.Navigator
      key={navigatorKey}
      initialRouteName={initialRouteName}
      screenOptions={{ headerShown: true, gestureEnabled: true, ...androidTransitionOptions }}
    >
      <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
          cardStyle: { backgroundColor: '#FFFFFF' },
          header: () => <RegisterHeader />,
        }}
      />
      <Stack.Screen
        name="Channels"
        component={ChannelsScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
          header: () => <ProfileHeader />,
        }}
      />
      <Stack.Screen
        name="DeleteAccount"
        component={DeleteAccountScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
          header: () => <DeleteAccountHeader />,
        }}
      />
      <Stack.Screen
        name="ChannelDetail"
        component={ChannelDetailScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
        }}
      />
      <Stack.Screen
        name="ChannelInfo"
        component={ChannelInfoScreen}
        options={{
          title: 'Channel info',
          headerShown: false,
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
          cardStyle: { backgroundColor: '#F5F5F5' },
        }}
        initialParams={{}}
      />
      <Stack.Screen
        name="ReportsChannelDetail"
        component={ReportsChannelDetailScreen}
        options={{
          headerShown: false,
          headerStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
          cardStyle: { backgroundColor: '#F5F5F5' },
        }}
      />
    </Stack.Navigator>
  );
}
