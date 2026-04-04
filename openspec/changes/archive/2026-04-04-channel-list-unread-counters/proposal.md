## Why

Users need to see how many unread items each channel has on the Channels list. The API already exposes `unreadCount` on each channel, but the list mapping clears it, so badges never reflect real data. The badge should also match the approved Figma channel card (including glow and typography) and keep long titles from overlapping the counter.

## What Changes

- Map each list row’s `unreadCount` from the channels API into `ChannelCard` (no badge when count is 0 or missing).
- Align unread pill layout, colors, typography, and the soft glow behind the pill with Figma nodes `11189:4822` (list context) and `11189:5317` (card with indicator).
- Reserve horizontal space for the title vs. the trailing counter column so the channel name truncates without drawing on top of the badge.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `channel-list-item-ui`: Extend row/unread presentation requirements to reference Figma `11189:5317` for pixel-level badge specs (including glow layer), title vs. counter placement, and binding visible unread state to API `unreadCount`.

## Impact

- `src/screens/Channels/useChannelsController.ts` (`mapApiChannelToDisplay`).
- `src/components/ChannelCard/ChannelCard.tsx` and styles (badge stack, title width constraint, optional blur/glow).
- `ChannelCard` tests and any list/search callers that rely on `unreadCount` behavior.
- Reuse existing blur dependency (`@sbaiahmed1/react-native-blur`) if the glow is implemented with blur, or platform shadows if that matches visuals without new deps.
