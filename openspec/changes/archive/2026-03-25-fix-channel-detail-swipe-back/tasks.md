## 1. Fix Swipe-back Gesture

- [x] 1.1 ~~Add `backgroundColor: colors.background.bg` (or `#F5F5F5`) to the `container` style in `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts` to ensure touch events are intercepted.~~ (Reverted: made background white on iOS; ScrollView alone handles touches correctly)
- [x] 1.2 Wrap the `ChannelDetailEmptyState` component rendering in a `ScrollView` inside `ChannelDetailScreen` with `contentContainerStyle={{ flex: 1 }}`.
- [x] 1.3 Change the `if (!noReviews)` conditional check back to `if (noReviews)` to ensure the empty state is displayed when there are no reviews.