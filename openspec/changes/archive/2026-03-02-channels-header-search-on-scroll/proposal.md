## Why

Channels screen header should start minimal (title + profile only); revealing the search row on scroll keeps the initial view clean and makes search available when the user is actively browsing the list. Design reference: Figma initial (node 9781-1315) vs scroll (node 9782-2487).

## What Changes

- **Channels screen header (initial):** Show only title "Каналы" and profile button; no search row.
- **Channels screen header (on scroll):** When the user scrolls the channel list down, the search row appears in the header (same styling as today).
- **Mock data:** Add more channel list items so scroll behaviour can be tested without a long list of real data.

## Capabilities

### New Capabilities
- `channels-screen-header`: Header with two visual states—collapsed (title + profile) and expanded (title + profile + search)—driven by list scroll position.

### Modified Capabilities
- (none)

## Impact

- **Affected code:** `src/screens/Channels/` (ChannelsScreen, ChannelsHeader, channelList).
- **APIs:** None.
- **Dependencies:** None.
