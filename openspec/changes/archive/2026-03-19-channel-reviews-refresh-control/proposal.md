# Proposal: Refresh control on channel reviews screen

## Why
Users viewing channel reviews have no way to manually refresh the list without leaving and re-entering the screen. Adding pull-to-refresh lets them refetch reviews on demand. The channel detail screen uses an inverted list (newest at bottom), so the refresh gesture appears at the bottom of the screen (swipe up to refresh).

## What Changes
- **Channel detail screen:** Add `RefreshControl` to the reviews `SectionList`. On pull (swipe up, since the list is inverted), trigger a refetch of reviews. Show the native refresh indicator while refetching.
- **Controller:** Expose refetch and loading state for the refresh control (controller already has `refetch`; we need `isFetching` or equivalent for the spinner).

## Capabilities

### New Capabilities
- `channel-reviews-refresh-control`: The channel reviews (channel detail) screen SHALL support pull-to-refresh to refetch reviews; the refresh control SHALL appear at the bottom of the list (inverted list behavior).

### Modified Capabilities
- None.

## Impact
- **Code:** `src/screens/ChannelDetail/ChannelDetailScreen.tsx` (add `RefreshControl` to `SectionList`), `src/screens/ChannelDetail/useChannelDetailController.ts` (expose `isRefetching` or use existing loading state for `refreshing` prop).
- **UX:** Users can pull up at the bottom of the reviews list to refresh; no new dependencies.
