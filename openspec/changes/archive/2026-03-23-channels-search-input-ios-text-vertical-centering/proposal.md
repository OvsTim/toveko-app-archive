## Why

After the cross-platform channels search alignment work, iOS still renders the search `TextInput` text (typed value and placeholder) slightly off vertical center relative to the search icon/border, while Android appears correct.

This change targets the iOS-specific `TextInput` vertical centering behavior caused by platform text layout defaults (font metrics / internal padding), and brings iOS into visual parity with Android.

## What Changes

- iOS-only styling update in `src/screens/Channels/ChannelsHeader.styles.ts` for the channels header search `TextInput`.
- Add explicit vertical centering for the iOS `TextInput` content (entered text + placeholder) via `textAlignVertical: 'center'`.
- Preserve all existing sizing (height, border radius) and interaction behavior (focus, typing, clearing, cancel).

## Capabilities

### New Capabilities

- `channels-search-input-ios-text-vertical-centering`: On iOS, the channels header search `TextInput` SHALL render typed text and placeholder visually centered relative to the search icon.

### Modified Capabilities

- None.

## Impact

- UI-only change scoped to the channels header search field in `src/screens/Channels/`.
- No API, backend, or dependency changes.
