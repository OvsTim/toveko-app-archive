## 1. Navigation (channelType gate)

- [x] 1.1 In Channels screen, when user taps a channel: if channel has variant `reporting` (channelType 3) navigate to the screen used for type 3; otherwise navigate to Channel Detail with channel id (per spec: no Channel Detail for type 3)
- [x] 1.2 In Channel Search screen, apply same logic on channel tap: variant `reporting` → screen for type 3; variant `simple` or `multi` → Channel Detail with channel id

## 2. Controller

- [x] 2.1 Add `useChannelDetailController(channelId: string)`: use `useChannelsList()` to resolve channel by matching id, use `useReviewsByChannel(Number(channelId))` for reviews; return channel (or null), reviews (reversed array), reviewsLoading, reviewsError, and refetch
- [x] 2.2 Ensure controller reverses the reviews array before exposing (newest first); when channel is not in list, still expose reviews so screen can render them (resilient per design)

## 3. Review row component

- [x] 3.1 Create presentational review row component: accept `ReviewItem` and callback props; display review info (e.g. providerName, locationName, reviewBody, rating, createdAt) and 3 buttons per Figma node 9855-46970; use `.styles.ts` for styles
- [x] 3.2 Wire the 3 buttons to callback props (e.g. onAnswer, onCopy, or per Figma); implement no-op or minimal callbacks in controller for this change

## 4. Empty state

- [x] 4.1 Create empty state component for Channel Detail per Figma node 9877-39528 (no reviews); use `.styles.ts` if needed

## 5. Channel Detail screen

- [x] 5.1 Replace placeholder screen: call `useChannelDetailController(route.params.channelId)` once; render loading state (e.g. ActivityIndicator) while reviewsLoading; use Screen–Controller pattern (no local state for reviews/channel)
- [x] 5.2 Render FlatList with reversed reviews using the review row component; show empty state when `!reviewsLoading && reviews.length === 0`; handle reviewsError (e.g. error message or retry)
- [x] 5.3 Add or update styles in `ChannelDetailScreen.styles.ts`; ensure list is virtualized (FlatList) and no pagination/load more

## 6. Verification

- [ ] 6.1 Manually verify: tap channel with variant `simple` or `multi` opens Channel Detail with reviews list (newest first); tap channel with variant `reporting` does not open Channel Detail
- [ ] 6.2 Manually verify: channel with zero reviews shows empty state after load; loading and error states display correctly
