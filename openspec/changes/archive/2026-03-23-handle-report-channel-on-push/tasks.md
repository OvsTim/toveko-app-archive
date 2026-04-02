## 1. Push channel routing helper

- [x] 1.1 Add `routePushChannelId(channelId: string, queryClient: QueryClient)` helper (e.g. in `src/navigation/` or `src/utils/`): get channels from `queryClient.getQueryData(queryKeys.channels.all)`; if channel id in list then route by `channelType` (1 or 2 → `navigateToChannelFromNotification`, 3 → `console.log`); if id not in list then `queryClient.refetchQueries({ queryKey: queryKeys.channels.all })` and in the refetch promise chain re-read cache and route or no-op
- [x] 1.2 Ensure channel id comparison is string-to-string (list items may have numeric `id`)

## 2. FCM handler and pending

- [x] 2.1 In App.tsx FcmEffects: replace direct `navigateToChannelFromNotification(channelId)` with call to `routePushChannelId(channelId, queryClient)`; import `queryClient` from `@query`
- [x] 2.2 In `tryNavigatePendingChannel` (rootRef): consume pending id then call `routePushChannelId(id, queryClient)` instead of dispatching navigate directly; import `queryClient` from `@query`

## 3. Verification

- [ ] 3.1 Manually verify: push with review channel id in cache → navigates to ChannelDetail
- [ ] 3.2 Manually verify: push with reporting channel id in cache → no navigation, console log
- [ ] 3.3 Manually verify: push with channel id not in cache → refetch then route or no-op; if id not in fresh list → no navigation
