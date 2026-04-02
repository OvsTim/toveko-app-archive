## Why

Currently, when the user has no related channels, the channels list does not show a clear empty state placeholder, or mishandles the `undefined` response from the channel list request. This change solves the problem by providing a consistent empty state placeholder with the text "У вас отсутствуют связанные каналы" using the same UI approach as `ChannelDetailEmptyState`, ensuring a better user experience when no channels exist.

## What Changes

- Add a new empty state placeholder component for the Channels list screen.
- Update the Channels list data fetching and rendering logic to properly handle `undefined` as an empty list.
- Display the empty state placeholder with the message "У вас отсутствуют связанные каналы" when the channels list is empty or `undefined`.
- The placeholder will reuse the UI pattern from `ChannelDetailEmptyState.tsx`.

## Capabilities

### New Capabilities
- `channel-list-empty-state`: Defines the empty state placeholder for the channel list when no channels are available.

### Modified Capabilities
- `channel-list`: Update requirements to handle `undefined` responses from the API gracefully as an empty list and to display the empty state.

## Impact

- **UI:** New empty state component displayed on the Channels screen.
- **Data handling:** Logic adjusting how `undefined` channel lists are processed.
- **Affected screens:** `ChannelsScreen` (or equivalent channels list screen/controller).