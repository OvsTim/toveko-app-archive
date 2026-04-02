# Header scroll state throttle — design

## Context

Two screens drive a discrete boolean from scroll position:

- **Channels list**: `searchRowExpanded` (scroll listener in `ChannelsScreen`). Thresholds: `y <= 24` → true, `y >= 36` → false; between 24–36 keeps `prev`. Visual collapse is already smooth via `scrollY.interpolate` in `ChannelsHeader`; the boolean drives tap targets and any conditional UI.
- **Channel info**: `expandedActive` (scroll listener in `ChannelInfoHeader`). Thresholds: `value <= 24` → expanded, `value >= collapseRangePx` (90) → collapsed; 24–90 keeps state. Again, interpolation is smooth; the boolean drives `pointerEvents` and the ID line visibility.

Scroll events can fire every frame. When the user scrolls slowly, `scrollY` often hovers around a single threshold (e.g. 23, 25, 24, 26). With one shared boundary for both directions, crossing it back and forth flips the state every time, causing visible jumps. Constraint: we must not change the existing interpolation ranges (0–collapseRangePx) used for animation; only the logic that updates the discrete expanded/collapsed boolean is in scope.

## Goals / Non-Goals

**Goals:**

- Discrete “expanded” vs “collapsed” state no longer flips on small scroll oscillations.
- Same behavior on both screens: slow scroll from top down (or back up) transitions once into collapsed (or expanded) without jumping.
- Reusable approach so both call sites share one strategy and stay in sync.

**Non-Goals:**

- Changing interpolation or animation curves.
- Adding new dependencies.
- Changing when the header *starts* to collapse visually (that remains 0 → collapseRangePx).

## Decisions

### 1. Hysteresis plus time delay

**Choice:** Use separate thresholds for “switch to expanded” vs “switch to collapsed” (hysteresis), not a time-based throttle.

**Rationale:** With hysteresis, e.g. “expand only when y &lt; expandThreshold, collapse only when y &gt; collapseThreshold” with expandThreshold &lt; collapseThreshold, the band between them is a dead zone: scroll can oscillate there without changing state. No extra delay, no timers, and behavior is deterministic. A time throttle would delay the flip until scroll “settles,” which can feel laggy and is harder to tune.

**Alternatives considered:** Time-based throttle (e.g. only update state 100ms after last scroll change) — adds latency. Debounce — same. Sticky threshold (require N consecutive frames past threshold) — more logic, similar effect to a wider hysteresis band.

### 2. Shared helper, per-screen thresholds

**Choice:** Introduce a small shared helper (function or hook) that, given current scroll position and current state, returns the next state using hysteresis. Each screen keeps its own numeric thresholds and passes them in.

**Rationale:** Logic lives in one place (single source of truth for “how we avoid flip-flop”); channels and channel info can use different threshold values (e.g. 24/36 vs 24/90) without duplicating logic. No new shared constants that might be wrong for one screen.

**Alternatives considered:** Inline logic in each screen — duplicates behavior and increases drift risk. Single shared constant set for both — channel info has a much larger collapse range (90px) than channels (36px), so one size doesn’t fit both.

### 3. Where the logic lives

**Choice:** A pure function in `src/utils/scrollExpandCollapseState.ts` for hysteresis, plus a hook in `src/hooks/useDelayedScrollExpandCollapse.ts` that holds state, a ref for the current value, and a timer ref. The hook takes thresholds and delay (e.g. 1000 ms), returns `[expanded, handleScrollY]`. On each `handleScrollY(y)` it computes next from the pure function; if next equals current it clears any pending timer; otherwise it (re)starts a timer to commit the new state after the delay. On unmount the hook clears the timer.

**Rationale:** The delay requires timers and refs, so a hook is appropriate. Both screens keep their existing scroll wiring (Animated.event listener or addListener) and only call `handleScrollY(scrollY)` with the current position.

### 4. Threshold values (hysteresis bands)

**Choice:** Keep the existing “at top” and “collapse range” as the *animation* boundaries. For the *discrete state* only, use a narrower band for “expand” and a slightly past “collapse” for “collapse”:

- **Channels:** e.g. expand when `y <= 20`, collapse when `y >= 40`. So band 20–40 is dead zone (current animation range 0–36 stays; we just don’t flip state when 20 &lt; y &lt; 40).
- **Channel info:** e.g. expand when `y <= 20`, collapse when `y >= 95`. Band 20–95 is dead zone (animation still 0–90).

So: expandThreshold &lt; collapseThreshold, with expandThreshold slightly below the current “at top” (24) so we don’t expand on tiny bounces, and collapseThreshold at or just above the current collapse boundary so we only collapse once we’re clearly past it.

**Rationale:** Minimal change to “when” the user sees collapse (still in the same scroll range); we only avoid flipping when they’re right on the edge. Exact numbers can be tuned in implementation (e.g. 24/36 → 20/40 for channels).

## Risks / Trade-offs

- **Wider hysteresis band:** A large dead zone (e.g. 20–95 on channel info) means after the user scrolls to 50, we might still show “expanded” for tap/ID until they pass 95. Trade-off: we accept that the discrete state can lag slightly behind the visual in the middle of the range in exchange for no jumping. Mitigation: keep the band only as wide as needed to absorb typical jitter (e.g. ~4–10px gap at the low end, ~5px at the high end).
- **Initial state:** Both screens start with expanded = true. If the user has scrolled and we remount, we might show expanded until the next scroll event. Existing behavior already relies on scroll events to sync; no change.
- **Ref vs state in Channel info:** Channel info currently uses a ref to avoid redundant setState. With hysteresis, we still only setState when the *computed* next state differs from current; the helper’s return value drives that. Ref can be removed if we always compute from (scrollY, expandedActive) and set only when different.

## Migration Plan

- Add the util and constants (or pass thresholds at call sites).
- Update Channels scroll listener to use the helper for `searchRowExpanded`; optionally move constants to a small shared or screen-local constants block.
- Update ChannelInfo scroll listener to use the same helper for `expandedActive`; remove the ref if redundant.
- Manual test: slow scroll on both screens, confirm no jumping at the boundary.

No rollback beyond reverting the change; no data or API impact.

## Open Questions

- None. Threshold numbers (20/40, 20/95) can be tuned during implementation if 24/36 and 24/90 feel better with a smaller gap.
