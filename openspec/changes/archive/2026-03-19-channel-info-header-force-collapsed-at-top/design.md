## Context

The Channel Info header (`src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`) is currently driven by:

- A scroll-linked `Animated.Value` (`scrollY`) updated from the active tab list (`src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts`).
- Visual interpolation derived from `scrollY`:
  - expanded visuals at `scrollY = 0`
  - collapsed visuals at `scrollY = collapseRangePx` (Figma-derived range, currently `COLLAPSE_RANGE_PX`)
- A separate delayed discrete state (`expandedActive`) from `useDelayedScrollExpandCollapse` (`src/hooks/useDelayedScrollExpandCollapse.ts`) used for `pointerEvents` routing between expanded and collapsed layers.
- Some scroll jitter stabilization (`src/screens/ChannelInfo/scroll/stabilizeChannelInfoScrollOffset.ts`) that ignores small backward deltas but passes through tiny top offsets to allow re-expansion.

Observed issue: when expanding back to the top, the boundary moment around `scrollTop == 0` does not match the intended initial expanded state. The goal is to make this boundary behavior deterministic and visually smooth:

- On initial open: header is expanded.
- On normal scroll: header collapses smoothly.
- On reaching the top boundary (`scrollTop` becomes `0`): play a short **collapse -> expand** animation, then leave the header expanded (same as initial state).

## Goals / Non-Goals

**Goals:**
- Make the header boundary behavior deterministic when the active tab list reaches `scrollTop == 0`.
- Ensure the boundary moment always ends with the header in expanded state.
- Trigger the boundary animation only when reaching `0` from a non-zero scroll position (avoid replaying while already at rest at the top).
- Preserve existing collapse/expand interpolation and thresholds for all non-boundary scroll offsets.

**Non-Goals:**
- Reworking the overall header animation system to Reanimated 4 (this change is scoped to the `scrollTop == 0` boundary).
- Changing header typography/layout tokens or Figma-based sizing.
- Removing existing hysteresis/delayed pointer routing logic globally.

## Decisions

### 1) Implement the boundary animation by overriding `scrollY` at the event boundary

**Decision:** Add a special-case in `useChannelInfoListScroll` that detects the moment the (stabilized) scroll offset transitions to the top boundary (`scrollTop == 0`). At that moment, temporarily override `scrollY` by running a short `Animated.timing` sequence:

1. Animate `scrollY` from its current collapsed-region value to a “visually collapsed” value (>= the discrete collapse threshold used by `useDelayedScrollExpandCollapse`).
2. Animate `scrollY` back to `0`.

**Rationale:** All expanded/collapsed visuals in `ChannelInfoHeader` are derived from `scrollY.interpolate`. By animating `scrollY` itself, the two layers’ height/opacity/transform interpolation stays consistent, producing a natural collapse->expand visual sequence without adding parallel “progress” variables.

**Alternatives considered:**
- Add an extra visual progress variable layered on top of interpolation. This risks desync between the visual interpolation and the discrete `pointerEvents` state.
- Change only `stabilizeChannelInfoScrollOffset` to “shape” offsets. This is less controllable: it depends on the scroll engine’s timing and may vary between platforms/device bounce behavior.

### 2) Gate the boundary trigger (avoid replay at rest)

**Decision:** Detect a transition condition such as:
- `rawOffsetY == 0` (or stabilized offset reaches `0`)
- previous stabilized offset was `> 0`

**Rationale:** Prevent replaying the boundary sequence while the user is already resting at the top (e.g., minor rerenders or small scroll fluctuations).

### 3) Cancel/override the boundary animation if the user scrolls away during it

**Decision:** While the boundary animation is running, ignore scroll updates that would move away from the top boundary, but cancel the sequence if the user scrolls down again (i.e., offsets become `> 0`).

**Rationale:** Avoid “fighting” scroll events and ensure responsiveness if the user immediately changes direction.

### 4) Align pointer routing with the visual end state by allowing immediate expand at the top boundary

**Decision:** Extend `useDelayedScrollExpandCollapse` to support an optional “immediate” mode when `scrollY` is at/near the top boundary. Concretely:
- Keep the current delayed commit delay for normal scroll-driven transitions.
- When `scrollY` hits the top boundary (or during the boundary animation’s final phase), bypass the delay so `expandedActive` flips to `true` immediately.

**Rationale:** The discrete `pointerEvents` routing currently waits `commitDelayMs` (1000ms). If the header visuals are already expanded but `expandedActive` lags, the user perceives this as incorrect expansion behavior (back button/taps routing mismatch).

**Alternatives considered:**
- Derive pointerEvents directly from interpolated visual progress. This would remove the discrete hysteresis entirely and may reintroduce jittery tap routing during fast oscillations.
- Reduce `commitDelayMs` globally. This would affect all transitions, not just the top boundary moment, and may hurt the original intent of the hysteresis/delay.

## Risks / Trade-offs

- [Risk] Animating `scrollY` may conflict with the native scroll event stream.
  - [Mitigation] Introduce an “edge animation in progress” guard in `useChannelInfoListScroll` and cancel if the user scrolls away.
- [Risk] Discrete state thresholds are not aligned with visual interpolation thresholds (`collapseThreshold` vs `collapseRangePx`).
  - [Mitigation] Animate to a value that satisfies both (>= discrete collapse threshold) so `expandedActive` updates can be aligned.
- [Risk] Platform-specific bounce/overscroll can make `rawOffsetY == 0` unreliable.
  - [Mitigation] Trigger based on stabilized offset reaching `0` (and/or `<= 0`), using the same stabilization logic already present.

## Migration Plan

- No data migrations.
- Code change is localized to Channel Info header scroll handling and (optionally) `useDelayedScrollExpandCollapse`.

## Open Questions

- What exact duration/easing should be used for the boundary sequence in practice (match the existing ~`200–250ms ease-out` expectation, or tune slightly after device testing)?
- Should the boundary trigger be based on `rawOffsetY == 0`, `stabilizedOffsetY == 0`, or `<= 0` to account for overscroll/bounce? The proposal assumes the stabilized value.

