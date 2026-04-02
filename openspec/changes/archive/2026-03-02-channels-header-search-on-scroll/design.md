## Context

Channels screen currently uses a custom header (ChannelsHeader) with a fixed layout: title row + search row + profile button. The list is a FlatList over `MOCK_CHANNELS`. Screen follows the screen–controller pattern; header is set via `navigation.setOptions({ header: () => <ChannelsHeader ... /> })`.

## Goals / Non-Goals

**Goals:**
- Header has two states: collapsed (title + profile only) when list is at top; expanded (title + profile + search row) when user has scrolled down.
- Scroll threshold is small (e.g. ~1–2 list items) so the search appears quickly when browsing.
- More mock channel items so the list is long enough to scroll and verify behaviour.

**Non-Goals:**
- Animating the search row (show/hide is enough; animation can be added later).
- Changing ChannelSearch screen or search behaviour.
- Changing controller data shape or API.

## Decisions

1. **Scroll state in screen, prop to header**  
   ChannelsScreen holds a boolean (e.g. `showSearchInHeader`) derived from FlatList `onScroll`. The header is a function in `setOptions`, so it re-renders when the screen re-renders; we pass `showSearchInHeader` into ChannelsHeader. Alternative: store scroll state in controller—rejected to keep controller free of UI-specific scroll logic.

2. **Threshold**  
   Use a small `contentOffset.y` threshold (e.g. 24–40 px). When `contentOffset.y > threshold`, show search. No hysteresis (same threshold for show/hide) to keep behaviour simple.

3. **FlatList `onScroll`**  
   Use `onScroll` with `scrollEventThrottle={16}` for smooth updates. No `Animated.event` unless we add animation later.

4. **Extra mock items**  
   Append more entries to `MOCK_CHANNELS` in `channelList.ts` (e.g. 5–8 more) with varied names so the list reliably requires scrolling on typical devices.

## Risks / Trade-offs

- **Re-renders:** Updating scroll state on scroll can cause frequent re-renders. Throttling via `scrollEventThrottle` and a single boolean (no object/array in state) keeps cost low.
- **Header closure:** The header is a function that closes over `showSearchInHeader`. When that changes, we must ensure the navigator re-renders the header. Using it inside `setOptions` in a `useEffect` that depends on `showSearchInHeader` achieves that.
