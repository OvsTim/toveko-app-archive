# Header scroll state throttle — proposal

## Why

On the channels list and channel info screens, header visibility (search row / expanded header) is driven by scroll position with simple thresholds. During slow or jittery scroll, `scrollY` can hover around those thresholds (e.g. 23 → 25 → 24 → 26), so the discrete state flips between true and false every frame or every few events. That causes visible jumps (search bar or expanded block snapping show/hide) instead of a smooth transition. We need to stabilize the discrete “expanded vs collapsed” state so it only commits after scroll has clearly crossed a zone, e.g. by throttling or hysteresis.

## What Changes

- **Investigation (done)**: Both headers use a scroll-driven boolean:
  - **Channels list** (`ChannelsScreen`): `searchRowExpanded` from scroll listener; `y <= 24` → true, `y >= 36` → false, else `prev`. No hysteresis; crossing 24 or 36 on every event can flip state when scroll oscillates.
  - **Channel info** (`ChannelInfoHeader`): `expandedActive` from `scrollY.addListener`; `value <= 24` → expanded, `value >= collapseRangePx` (90) → collapsed; middle zone leaves state unchanged. Ref avoids redundant setState but oscillations around 24 or 90 can still cause visible toggling.
- **Throttle / hysteresis**: Introduce a shared or per-screen strategy so the discrete state only updates when scroll has “clearly” entered the expand or collapse zone (e.g. time-based throttle, or hysteresis with separate expand/collapse thresholds), so slow scroll no longer causes jumping.
- **Channels list**: Apply the strategy to `searchRowExpanded` so the search row hides without jumping when slowly scrolling down from the top.
- **Channel info**: Apply the strategy to `expandedActive` so the header collapses without jumping when slowly scrolling.

Non-goals: changing the visual interpolation (e.g. `scrollY.interpolate`) — that stays as-is; only the discrete state used for pointer events and conditional UI is stabilized.

## Capabilities

### New Capabilities

- `scroll-header-state-throttle`: Shared behavior for scroll-driven header expand/collapse state: throttle or hysteresis so the boolean (expanded/collapsed or search visible/hidden) does not flip on small scroll oscillations; smooth scroll transitions without state jumps.

### Modified Capabilities

- (none — no existing openspec specs for these screens)

## Impact

- **Code**: `src/screens/Channels/ChannelsScreen.tsx` (scroll listener and `searchRowExpanded`), `src/screens/Channels/ChannelsHeader.tsx` (consumes `searchRowExpanded`); `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx` (scroll listener and `expandedActive`). Possibly a shared hook or util under `src/utils/` or next to these screens for the throttle/hysteresis logic.
- **Constants**: May add or adjust thresholds in `src/screens/Channels/ChannelsScreen.tsx` and `src/screens/ChannelInfo/scroll/channelInfoScrollConstants.ts` if we use hysteresis (e.g. expand threshold &lt; collapse threshold).
- **APIs / dependencies**: No new dependencies required; can use timers or scroll-delta logic with existing React/RN APIs.
