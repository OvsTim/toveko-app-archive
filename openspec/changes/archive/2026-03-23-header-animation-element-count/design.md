## Context

Channel Info has a Reanimated 4 scroll-driven header. `scrollY` is a `SharedValue<number>` stored in `ChannelInfoScrollContext` and consumed by `ChannelInfoHeader` via `useAnimatedStyle` worklets entirely on the UI thread. Each tab (`ParticipantsTabScreen`, `PlacesTabScreen`) drives `scrollY` through `useChannelInfoListScroll`, which also handles snap-to-expand/collapse on drag end and momentum end.

When a tab has 10–15 items the list barely overflows the visible area. The user can drag the header partway into collapse, but the snap immediately reverses it — the header flickers without benefit. Locking the header expanded for this count range removes the flicker.

## Goals / Non-Goals

**Goals:**
- Lock the header in fully-expanded state when the active tab contains 10–15 items (inclusive).
- Re-evaluate the lock on every tab focus change (the newly focused tab's count applies immediately).
- Keep all animation logic on the UI thread — no new JS-bridge round trips for the lock check.
- Extract threshold values as named constants.

**Non-Goals:**
- Changing the header collapse animation for counts outside [10, 15].
- Persisting or animating the transition into/out of locked state (instant, no fade).
- Modifying the ChannelDetail screen header.

## Decisions

### D1 — Store active tab item count as a Reanimated SharedValue

`ChannelInfoScrollContext` already stores `scrollY` as a `SharedValue` so the header worklets run on the UI thread. For the same reason, `activeTabItemCount` is added as `SharedValue<number>`. This lets the `expandedStyle`, `titleStyle`, and `idStyle` worklets read the count synchronously without any JS callback.

Alternative considered: store count in regular React state and pass `isLocked: boolean` as a prop to `ChannelInfoHeader`. Rejected because it requires a JS re-render cycle each time the active tab changes, and threading a new prop through the context boundary is messier.

### D2 — Evaluate the lock predicate inside existing header worklets

Each animated style worklet in `ChannelInfoHeader` already reads `scrollY.value` and `expandedHeightSV.value`. Adding:

```ts
const locked = activeTabItemCount.value >= LOCK_EXPANDED_MIN &&
               activeTabItemCount.value <= LOCK_EXPANDED_MAX;
```

at the top of each worklet and returning the fully-expanded values when `locked` is the minimal change. No new `useAnimatedStyle` hooks needed.

Alternative considered: clamp `scrollY.value` to `0` in the scroll handler when locked. Rejected because it would corrupt the scroll position the FlatList tracks, causing a mismatch between list content offset and `scrollY` once the lock lifts.

### D3 — Snap logic always snaps to 0 when locked

`useChannelInfoListScroll.snapHeader` calls `scrollToOffset({ offset: target })` where `target` is either `0` or `expandedHeaderHeight`. When `activeTabItemCount` is in the lock range, `snapHeader` SHALL always use `target = 0`. This is read on the JS thread (the snap uses `listRef`), so we derive a JS-side boolean from the shared value using `activeTabItemCount.value` at call time.

### D4 — Count is set when a tab gains focus, same as `setFocusedTabIndex`

`useChannelInfoListScroll` already calls `setFocusedTabIndex(tabIndex)` in the `isFocused` effect. A new `setActiveTabItemCount(count)` call is added in the same effect. Each tab passes its `data.length` to `useChannelInfoListScroll` so it can forward it on focus.

Single-tab layout (Participants only, no `Tab.Navigator`) gains focus once on mount and never changes tab — the same path handles it naturally.

## Risks / Trade-offs

- **Item count at focus time may not match count at render time** if data loads after the tab gains focus. The effect has `isFocused` in its deps but not the item count. Mitigation: add the count to deps so the effect re-runs when data arrives, re-evaluating the lock.
- **Slight over-lock during loading**: if data arrives and bumps count from 9 to 12 while the tab is already focused, the header will re-lock. This is acceptable — it's a fast transition to a stable state.
- **No smooth transition into/out of lock**: if items are added/removed while the screen is open and the count crosses the threshold, the header will snap. This edge case is unlikely in practice (the list is not live-updated on this screen).

## Open Questions

- Should the lock range upper bound (15) be re-evaluated with actual device viewport sizes? On tall phones 15 items might comfortably fit without overflow. Confirmed as a product decision for now; constants are named so they're easy to adjust.
