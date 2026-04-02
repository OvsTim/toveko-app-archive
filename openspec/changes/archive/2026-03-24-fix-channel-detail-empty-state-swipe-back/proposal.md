## Why

`ChannelDetail` empty state currently renders through an incorrect branch, which breaks expected screen behavior and can block back-swipe gestures in the "no reviews" case on both iOS and Android.

## What Changes

- Fix `ChannelDetailScreen` empty-state condition so empty content renders only when there are no reviews.
- Keep the normal reviews list path unchanged and preserve custom header behavior.
- Verify the empty-state path does not block stack back gesture on iOS and Android and still supports button-based back.

## Capabilities

### New Capabilities
- `channel-detail-empty-state-navigation`: Empty state in Channel Detail preserves native back navigation gestures.

### Modified Capabilities
- None.

## Impact

- Affected UI code: `src/screens/ChannelDetail/ChannelDetailScreen.tsx`.
- No API or data-model changes.
- No new dependencies.
