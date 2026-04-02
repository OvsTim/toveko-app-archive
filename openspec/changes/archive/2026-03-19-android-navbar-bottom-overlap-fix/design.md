## Context

Several Android screens with list content and fixed bottom action buttons are currently laid out without explicitly reserving space for the system navigation bar. This is most visible when users choose Android three-button navigation instead of gesture navigation: the bottom action row can overlap the navbar area and appear partially hidden.

The current code already has per-screen styling and common list patterns, but inset handling is not consistently applied to bottom action containers. We need a reusable, low-risk approach that keeps existing UI behavior while ensuring bottom actions remain visible and tappable on Android.

## Goals / Non-Goals

**Goals:**
- Ensure bottom action areas in affected list screens render above Android system navigation bars.
- Apply a consistent inset strategy across the impacted screens.
- Keep behavior unchanged on iOS and on Android gesture navigation where no extra inset is needed.

**Non-Goals:**
- Redesigning list screens or changing button interaction behavior.
- Refactoring unrelated screen architecture or state management.
- Introducing new navigation libraries or changing app-wide navigation configuration.

## Decisions

- Use safe-area bottom inset data to pad the bottom action container on Android.
  - Rationale: It directly reflects runtime system inset values and adapts to device mode differences.
  - Alternative considered: Hardcoded bottom spacing. Rejected because values vary by device and navigation mode.

- Scope changes to screen layout containers and style primitives used by affected list screens.
  - Rationale: Minimal blast radius and easy verification.
  - Alternative considered: Global wrapper changes at navigator level. Rejected for higher regression risk in unrelated screens.

- Keep existing list/footer logic, adding only the necessary additional bottom spacing where actions are fixed at the bottom.
  - Rationale: Avoid behavior regressions and preserve current UX flows.
  - Alternative considered: Moving actions into scroll content. Rejected because it changes interaction expectations.

## Risks / Trade-offs

- [Some screens may already include manual bottom margins] -> Audit each touched screen and remove duplicated spacing when applying inset padding.
- [Inset handling differences across Android versions/OEMs] -> Use runtime safe-area inset values and verify on emulator/device with three-button navigation.
- [Visual spacing could look too large on gesture mode] -> Apply additional padding conditionally and keep existing baseline spacing conservative.
