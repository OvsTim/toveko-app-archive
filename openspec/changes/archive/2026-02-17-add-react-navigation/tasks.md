# Tasks: Add React Navigation

## 1. Dependencies and config

- [x] 1.1 Install @react-navigation/native, @react-navigation/native-stack, react-native-screens
- [x] 1.2 Add @navigation/* path alias to tsconfig.json (if not present)

## 2. Navigation layer

- [x] 2.1 Add src/navigation/types.ts with RootStackParamList (Auth, Channels, Profile undefined; ChannelDetail { channelId: string }; ChannelInfo optional)
- [x] 2.2 Add src/navigation/RootStack.tsx with createNativeStackNavigator, register Auth, Channels, Profile, ChannelDetail, ChannelInfo; accept initialRouteName and key from props
- [x] 2.3 Add src/navigation/index.ts re-exporting types and RootStack

## 3. Auth context

- [x] 3.1 Create auth context (e.g. src/contexts/AuthContext.tsx) with isAuthenticated and setAuthenticated; provide from App
- [x] 3.2 Wire AuthScreen to call setAuthenticated(true) on successful login (after existing validation and mock delay)

## 4. Draft screens

- [x] 4.1 Add ChannelsScreen (src/screens/Channels/): title "Channels", buttons/links to navigate to Profile, ChannelDetail (with sample channelId), ChannelInfo
- [x] 4.2 Add ProfileScreen (src/screens/Profile/): minimal draft with title "Profile"
- [x] 4.3 Add ChannelDetailScreen (src/screens/ChannelDetail/): read channelId from route.params, display title and channelId
- [x] 4.4 Add ChannelInfoScreen (src/screens/ChannelInfo/): minimal draft with title "Channel info"
- [x] 4.5 Add index.ts for each new screen folder exporting the screen component

## 5. App entry and integration

- [x] 5.1 In App.tsx wrap with NavigationContainer and auth provider; render RootStack with initialRouteName and key derived from isAuthenticated (Auth vs Channels)
- [x] 5.2 Ensure RootStack uses screen components from @screens (Auth, Channels, Profile, ChannelDetail, ChannelInfo)

## 6. Verification

- [x] 6.1 Manually verify: app start shows Auth; login success shows Channels; from Channels can open Profile, ChannelDetail, ChannelInfo and back
