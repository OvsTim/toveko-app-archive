# Tasks: TanStack Query Integration

## 1. Setup

- [x] 1.1 Add @tanstack/react-query, @tanstack/react-query-persist-client, @tanstack/query-async-storage-persister to package.json
- [x] 1.2 Add @query path alias in tsconfig.json pointing to src/query

## 2. Provider and QueryClient

- [x] 2.1 Create src/query/queryClient.ts with QueryClient and default options (gcTime 24h, staleTime 5min, retry 1, refetchOnMount, refetchOnWindowFocus, refetchOnReconnect)
- [x] 2.2 Create src/query/QueryProvider.tsx using PersistQueryClientProvider with createAsyncStoragePersister(AsyncStorage), throttleTime 1000
- [x] 2.3 Wrap app with QueryProvider after auth rehydration (same level as NavigationContainer)

## 3. Query keys

- [x] 3.1 Create src/query/keys.ts with query key factory: channels, channels.accounts(id), channels.places(id), user.info, devices, devices.one(id), reviews(channelId)

## 4. Query hooks

- [x] 4.1 Create src/query/hooks/channels.ts with useChannelsList, useChannelAccounts(channelId), useChannelPlaces(channelId) calling existing API fetchers
- [x] 4.2 Create src/query/hooks/user.ts with useUserInfo
- [x] 4.3 Create src/query/hooks/devices.ts with useDevice(deviceId) calling deviceGet
- [x] 4.4 Create src/query/hooks/reviews.ts with useReviewsByChannel(channelId)

## 5. Mutation hooks

- [x] 5.1 Create src/query/hooks/auth.ts with usePostToken, useLogin, useRefresh; login success invalidates ['user','info']
- [x] 5.2 Add useDeviceSave, useDeviceUpdate, useDeviceDelete to devices hooks with appropriate query invalidation on success

## 6. Logout cache clear

- [x] 6.1 Wire queryClient.clear() to run when user logs out (authStore.logout)

## 7. Migrate controllers

- [x] 7.1 Migrate useChannelsController to use useChannelsList; return channels, channelsLoading, channelsError, refetchChannels
- [x] 7.2 Migrate useProfileController to use useUserInfo for profile data; return profile, profileLoading, profileError, refetchProfile (or equivalent)
- [x] 7.3 Migrate useAuthController to use useLogin/usePostToken for auth mutations
- [x] 7.4 Migrate useChannelDetailController (if exists) or any controller that fetches channel accounts/places to use query hooks

## 8. Remove mocks and wire screens

- [x] 8.1 Replace MOCK_CHANNELS in Channels and ChannelSearch with data from useChannelsList; add loading and error handling to screens
- [x] 8.2 Ensure screens receive and render controller query state (loading, error, refetch) without importing useQuery/useMutation
