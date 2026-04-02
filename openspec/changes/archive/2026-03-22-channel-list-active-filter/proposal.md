## Why

The channels API returns both active and inactive channels. Inactive entries should not appear in the main channel list so users only see channels they can use.

## What Changes

- The Channels list screen SHALL include only channels whose `active` flag is true.
- Search and empty states SHALL apply to this filtered set (no inactive rows, no matches against inactive-only names).
- No API contract change: filtering is client-side using the existing `active` field on list items.

## Capabilities

### New Capabilities

- None

### Modified Capabilities

- `channel-list`: Add a requirement that the list surface on the Channels screen shows only active channels; inactive channels are omitted from the list data used for rendering and search.

## Impact

- `src/screens/Channels/useChannelsController.ts` (derive list from API data with `active === true` before map/search).
- Possibly `src/screens/Channels/ChannelsScreen.tsx` only if empty-state logic must align with the filtered set (today driven by controller `channels` / `displayChannels`).
- `useChannelsList` / `ChannelInfo` and other consumers of the raw query cache are unchanged unless implementation chooses a shared helper (design detail).

