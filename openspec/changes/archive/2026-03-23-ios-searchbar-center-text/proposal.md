## Why

On iOS, the Channels search field renders with noticeable extra inner top padding, so the entered value and the placeholder do not appear vertically centered relative to the search icon. This is a visual polish issue that makes the control feel misaligned.

## What Changes

- iOS-only: remove the extra vertical padding inside the search input container so the text area uses the full control height.
- iOS-only: vertically center both placeholder and entered value text within the `TextInput` (so they align with the search icon).
- iOS-only: apply the same centering approach to the placeholder-only (collapsed) search row state.
- No behavior changes: search query handling, focus/cancel animation, and navigation remain unchanged.

## Capabilities
### New Capabilities

- `channels-searchbar-ios-vertical-centering`: On iOS, the Channels search bar placeholder and entered value text SHALL appear vertically centered relative to the search icon (no extra inner top padding).

### Modified Capabilities

- None

## Impact

- UI only: `src/screens/Channels/ChannelsHeader.tsx` (Channels search field rendering)
- Styling only: `src/screens/Channels/ChannelsHeader.styles.ts` (iOS-specific vertical padding + text vertical centering)
- No API, navigation, state management, or dependencies changes.

