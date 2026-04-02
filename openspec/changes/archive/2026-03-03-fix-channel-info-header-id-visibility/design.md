## Context

`ChannelInfoHeader` currently drives most visual transitions with `scrollY` interpolation, but channel ID rendering is gated by `expandedActive` from `useDelayedScrollExpandCollapse`. That hook commits state changes after a delay (`COMMIT_DELAY_MS = 1000`), so channel ID visibility does not stay synchronized with the collapse/expand interpolation.

## Goals / Non-Goals

**Goals:**
- Make channel ID visibility update immediately with scroll progress.
- Remove delayed mount/unmount behavior for channel ID during collapse/expand.
- Keep existing header layout, typography, and overall collapse animation.

**Non-Goals:**
- Redesign header structure, spacing, or typography.
- Replace the delayed expanded/collapsed state system for all header elements.
- Change API/data contracts for Channel Info.

## Decisions

- Render channel ID in a persistent `Animated.View` whenever `channel.id` exists, instead of conditionally mounting with `expandedActive`.
  - Rationale: removes state commit delay from ID appearance/disappearance while preserving existing interpolation-driven animation.
  - Alternative considered: reducing `COMMIT_DELAY_MS`. Rejected because it still couples ID visibility to discrete state and can regress other interactions.
- Drive channel ID opacity directly from `progress` (same signal as expanded header section).
  - Rationale: keeps transition synchronized with existing collapse interpolation and avoids threshold-based flicker.
  - Alternative considered: introducing a separate derived interpolation for ID. Rejected as unnecessary complexity for equivalent behavior.

## Risks / Trade-offs

- [Risk] Persistent mounted ID text could overlap with other elements if style assumptions change later. -> Mitigation: keep current absolute positioning and opacity-driven visibility, plus manual verification during collapse and expansion.
- [Trade-off] Expanded/collapsed pointer-event gating still relies on delayed state in this component. -> Mitigation: scope this change only to ID visibility, which addresses the reported issue without broad behavior changes.
