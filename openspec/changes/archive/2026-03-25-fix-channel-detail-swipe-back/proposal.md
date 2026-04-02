## Why

Currently, the `ChannelDetailEmptyState` screen doesn't receive the swipe-back gesture properly. This breaks the expected navigation experience on iOS, where users expect to be able to swipe from the left edge of the screen to go back, especially on empty states where there's no other scrollable content.

## What Changes

- Wrap the `ChannelDetailEmptyState` component rendering in a `ScrollView` inside `ChannelDetailScreen`, or properly integrate it with a background color/gestures so that it intercepts and passes edge swipes to the React Navigation stack.
- Restore the correct conditional rendering for empty state (it was temporarily inverted for testing).

## Capabilities

### New Capabilities
- `channel-detail`: Fix swipe-back gesture handling when viewing a channel with no reviews.

### Modified Capabilities

## Impact

- `src/screens/ChannelDetail/ChannelDetailScreen.tsx`
- `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts` (if background color fix is applied)