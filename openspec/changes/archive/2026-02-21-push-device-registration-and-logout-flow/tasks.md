## 1. Logout flow (auth store + FCM token)

- [x] 1.1 Update authStore.logout() so it does not set firebaseToken to null (leave FCM token untouched per spec)
- [x] 1.2 Confirm Profile logout path calls queryClient.clear() and authStore.logout(); verify AppNavigator shows Auth screen after logout (no code change if already correct)

## 2. FCM: remove auto-request of permission

- [x] 2.1 In useFcm init effect, remove the logic that auto-requests permission on mount (iOS: requestMessagingPermission when not-determined; Android: requestAndroidNotificationPermission). Keep token resolution, registerDeviceForRemoteMessages, onTokenRefresh, and message/opened handlers

## 3. FCM context and device registration in App

- [x] 3.1 Add FcmContext (e.g. in src/contexts or next to App) that provides requestPermission and permissionStatus from useFcm; App mounts useFcm once and provides context value
- [x] 3.2 In App, add effect that calls deviceSave(Platform.OS, fcm.token) when authStore.isAuthenticated && fcm.token; effect deps: [authStore.isAuthenticated, fcm.token]. Use deviceSave from @api, Platform from react-native

## 4. Channels: request permission on mount

- [x] 4.1 Channels screen or useChannelsController consumes FcmContext; on first mount when permissionStatus === 'not-determined', call requestPermission() once (e.g. in useEffect)
