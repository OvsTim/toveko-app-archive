## Context

The Channel Info screen has a collapsible header driven by `scrollY` (an `Animated.Value`). Two separate systems currently fight each other:

1. **Scroll-driven interpolation** – `scrollY` is updated on every scroll event via `scrollY.setValue(stabilizedOffsetY)`. The header's opacity, height, and translateY are all interpolated from this value, so the visual follows the finger continuously.
2. **Timer-based expand/collapse commit** (`useDelayedScrollExpandCollapse`) – a separate piece of state (`expandedActive`) flips after a 1 s debounce timer. This controls `pointerEvents` on the two container views (expanded vs. collapsed). The flip is instantaneous and unrelated to `scrollY`, so after the timer fires the header can visually jump.
3. **Top-edge bounce sequence** (`startTopEdgeSequence`) – when `scrollY` crosses zero while scrolling downward, a two-step `Animated.sequence` (collapse → expand) plays. This animation drives `scrollY` while the user may simultaneously be sending real scroll events, causing conflicts.

Result: testers see the header "jerk" because the three systems produce conflicting visual states at the same time.

## Goals / Non-Goals

**Goals:**
- Header follows the user's finger proportionally during active scrolling (keep existing interpolation).
- When the user ends a drag (`onScrollEndDrag`) or momentum finishes (`onMomentumScrollEnd`), the header animates to the nearest stable position: fully expanded (scrollY = 0) or fully collapsed (scrollY = `COLLAPSE_RANGE_PX`), whichever is closer.
- The snap is a short timed animation (~180 ms, `Easing.out(Easing.cubic)`) – intentional, not instant, not bouncy.
- `pointerEvents` on header containers are derived from the animated progress value crossing 0.5, not from a separate boolean state.
- No new npm dependencies.

**Non-Goals:**
- Rewriting scroll logic with Reanimated 2 / worklets (out of scope for this fix).
- Changing the header layout, design, or measurements.
- Addressing other screens' headers.

## Decisions

### 1. Snap-on-release replaces both the timer-commit and the bounce sequence

**Decision:** On scroll end, animate `scrollY` to 0 or `COLLAPSE_RANGE_PX` using `Animated.timing` (~180 ms).

**Rationale:** The root cause of jank is that `scrollY` and `expandedActive` are independent. Eliminating `expandedActive` and the bounce sequence leaves a single source of truth (`scrollY`) that all visuals derive from. Any scroll end always resolves to a clean state.

**Alternative considered:** Keep `useDelayedScrollExpandCollapse` but animate the boolean commit with an `Animated.timing` on a separate value. Rejected – still two values that can diverge; the abstraction adds complexity without fixing the root cause.

### 2. Snap threshold at 50 % of collapse range

**Decision:** If `scrollY < COLLAPSE_RANGE_PX / 2` at drag-end → snap to 0 (expand). Otherwise → snap to `COLLAPSE_RANGE_PX` (collapse).

**Rationale:** Simple, predictable, matches native iOS/Android collapsing toolbar conventions.

**Alternative considered:** Snap to top always (instant collapse on any upward drag). Simpler but loses the expand gesture when the user barely scrolled.

### 3. Cancel in-flight snap if the user starts dragging again

**Decision:** Store the in-flight `Animated.CompositeAnimation` in a ref; call `.stop()` inside `onScrollBeginDrag`.

**Rationale:** Prevents the snap animation from fighting a new scroll gesture.

### 4. `pointerEvents` derived from animated value, not state

**Decision:** Remove the `expandedActive` boolean. Threshold the `progress` animated value at 0.5 with a JS-thread listener that sets a React state `isExpanded` only for pointer-events decisions, not for visual layout.

**Rationale:** The visual and interactivity decisions now share the same `scrollY` source; no timer can cause them to diverge.

## Risks / Trade-offs

- **JS-thread animation** – `Animated.timing` with `useNativeDriver: false` runs on the JS thread, so a heavy JS frame during the snap could stutter slightly. Mitigated by keeping the snap short (180 ms) and avoiding any heavy work on scroll-end.
- **`onScrollEndDrag` not fired on iOS rubber-band** – if the user overscrolls past 0 and iOS bounces back, `onScrollEndDrag` fires with a negative offset. Guard: clamp the snap target to ≥ 0.
- **`onMomentumScrollEnd` vs `onScrollEndDrag`** – when momentum is active, `onScrollEndDrag` fires first but momentum continues. Strategy: trigger snap only from `onMomentumScrollEnd` when momentum started, or from `onScrollEndDrag` when `velocity` is near zero. Simplest approach: always snap from `onMomentumScrollEnd`; if no momentum, snap from `onScrollEndDrag` (the event fires without a subsequent momentum event).

## Migration Plan

1. Remove `startTopEdgeSequence`, `stopTopEdgeSequence`, and all associated refs/constants from `useChannelInfoListScroll`.
2. Add `onScrollBeginDrag`, `onScrollEndDrag`, `onMomentumScrollBegin`, `onMomentumScrollEnd` handlers that implement snap logic.
3. In `ChannelInfoHeader`, remove `useDelayedScrollExpandCollapse` and its `useEffect` listener. Replace `expandedActive` with a `isExpanded` derived from a `scrollY` listener crossing the `COLLAPSE_RANGE_PX / 2` threshold.
4. Delete or deprecate `stabilizeChannelInfoScrollOffset` backward-ignore logic if it's no longer needed (it was partly compensating for the bounce jitter).
5. QA on both iOS and Android focusing on: fast flings, slow drags, rubber-band overscroll, tab switching.
