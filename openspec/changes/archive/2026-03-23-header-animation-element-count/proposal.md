# Header Animation: Element Count Expansion Lock

## Why

The Channel Info header collapse animation creates a poor experience when a tab has just enough items to trigger scrolling but not enough to make the collapsed header useful. With 10–15 items the list barely overflows the screen, so scrolling collapses the header and then snaps it back immediately — the animation fires without giving users any real additional content area. Locking the header expanded in this range eliminates the jarring snap and makes the expanded state the permanent, readable view.

## What Changes

- When the active tab (or the only tab in single-tab layout) contains between 10 and 15 items inclusive, the header is locked in the expanded state — scroll-driven collapse is suppressed.
- Outside that range (< 10 or > 15 items) the header behaves as normal: too-short lists have no overflow to scroll, longer lists animate normally.
- Tab switches re-evaluate the lock based on the newly focused tab's item count.
- The element count threshold (10–15) is extracted as named constants for maintainability.

## Capabilities

### New Capabilities
- (none)

### Modified Capabilities
- `channel-info-header-scroll`: Add element-count gate that prevents header collapse when the active tab's list has 10–15 items; expose item count to scroll context so the header animation layer can suppress interpolation.

## Impact

- `src/screens/ChannelInfo/scroll/ChannelInfoScrollContext.tsx`: store active tab item count as a shared value or context state; expose `setActiveTabItemCount`.
- `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts`: pass the tab's item count into scroll context when the tab gains focus; skip scroll update or clamp `scrollY` to 0 when lock is active.
- `src/screens/ChannelInfo/tabs/ParticipantsTabScreen.tsx`, `PlacesTabScreen.tsx`: pass their respective list lengths to `useChannelInfoListScroll`.
- `src/screens/ChannelInfo/scroll/channelInfoScrollConstants.ts`: add `LOCK_EXPANDED_MIN` and `LOCK_EXPANDED_MAX` constants (10 and 15).
- `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`: consume the lock flag from scroll context and skip collapse-range interpolation when locked.
