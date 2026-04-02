## Context

`ChannelsScreen` controls header search visibility through animated values driven by list scroll events. The desired behavior is straightforward: search is visible at screen start, hidden when scrolling down, and visible while scrolling up.

## Goals / Non-Goals

**Goals:**
- Make search visible on first render.
- Hide search when the user scrolls down.
- Re-show search when the user scrolls up.
- Avoid flicker from tiny scroll delta noise.

**Non-Goals:**
- Changing filtering/search logic.
- Redesigning header layout or typography.
- Changing other channel list UI states.

## Decisions

- Drive visibility from scroll direction in `ChannelsScreen` using previous and current `contentOffset.y`.
  - Alternative: top-only detection (show only at `y <= 0`). Rejected because the expected behavior is to keep search visible on upward scroll.
- Initialize header animation values in visible state (`1`) and transition to hidden (`0`) when leaving top.
  - Alternative: start hidden and reveal later. Rejected because initial state must be visible.
- Keep a small direction threshold to avoid animation toggles on tiny delta noise.
  - Alternative: exact per-frame equality checks. Rejected due to bounce/jitter noise on devices.

## Risks / Trade-offs

- [iOS bounce may produce negative offsets] -> Clamp offset to `0` before storing normalized scroll position.
- [Tiny scroll jitter can retrigger animation] -> Only animate when target state changes.
- [Manual QA needed for interaction parity] -> Validate initial, down-scroll, and up-scroll flows with search typing.
