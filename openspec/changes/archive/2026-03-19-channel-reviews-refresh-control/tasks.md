## 1. Controller

- [x] 1.1 In `useChannelDetailController`, destructure `isFetching` from `useReviewsByChannel` and expose it as `reviewsRefetching` (or equivalent) on the controller interface so the screen can drive the RefreshControl `refreshing` prop (see design.md).

## 2. Screen

- [x] 2.1 In `ChannelDetailScreen`, add `RefreshControl` from `react-native` to the reviews `SectionList`: `refreshing={c.reviewsRefetching}`, `onRefresh={c.refetch}`. Ensure the list that shows reviews (with sections) is the one that receives the refresh control (spec: pull-to-refresh at bottom for inverted list).
