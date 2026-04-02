## Context

`channel info` uses a collapsible header with two tabs. The current behavior includes a freeze condition around 10-15 users and does not reliably collapse when list content is short. This creates inconsistent interaction between tabs and breaks expected scroll-to-collapse behavior across platforms.

## Goals / Non-Goals

**Goals:**
- Remove item-count-based freeze logic from `channel info` collapsible header behavior.
- Share one header collapse state across the two tabs.
- Keep independent scroll offset per tab so tab content position is preserved.
- Allow header collapse gestures even when a tab has too little content to naturally scroll.
- Keep existing header visual style values unchanged.
- Keep behavior consistent on iOS and Android.

**Non-Goals:**
- Redesign header visuals, spacing, typography, or animations.
- Change tab layout, order, naming, or data sources.
- Introduce new dependencies for gesture/animation behavior.

## Decisions

1. Use a single source of truth for header collapse progress in the `channel info` container/controller.
   - Rationale: shared state guarantees both tabs render the same header state during tab switches.
   - Alternative considered: per-tab collapse state with sync on focus. Rejected due to visual jumps and race conditions.

2. Store scroll offsets per tab independently and restore them when switching tabs.
   - Rationale: matches expected "tabs keep their own scroll" UX while still sharing the header state.
   - Alternative considered: resetting non-active tab offset. Rejected because it loses user context.

3. Remove list-size guardrails that disable collapse under 10-15 items.
   - Rationale: requirement explicitly removes freeze and expects collapse logic to always run.
   - Alternative considered: lower threshold instead of removing. Rejected because it keeps edge-case inconsistency.

4. Support collapse interaction for short-content tabs via gesture/scroll event handling that updates header state even without full content scrolling.
   - Rationale: ensures collapse works when user drags on a short list.
   - Alternative considered: keep natural scroll-only collapse. Rejected because short lists cannot trigger reliable collapse.

5. Guarantee short-list behavior by adding a stable footer spacer for very short lists and collapsing on drag start.
   - Rationale: very short lists (for example 1-2 rows) may not emit reliable scroll offsets on all devices; drag-start collapse removes dependency on later offset events while avoiding collapse on simple taps.
   - Alternative considered: content-size-driven dynamic spacer. Rejected because it is more fragile and can cause unstable measurements.

## Risks / Trade-offs

- Shared header state with independent tab offsets can produce mismatch after rapid tab switches -> reconcile offsets on tab focus and clamp values to header range.
- Short-content drag handling may feel different across iOS and Android physics -> use the same collapse clamping rules and validate on both platforms.
- Removing freeze guard may expose existing assumptions in legacy code paths -> add targeted tests/manual checks for low/high item counts.
