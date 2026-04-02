## Context

ChannelList has minor but visible UI inconsistencies that reduce polish in a frequently visited screen. The search field visibility trigger, text/icon alignment, and empty-state styling all live in the same UI area, so they should be adjusted together to avoid fragmented behavior and repeated rework.

## Goals / Non-Goals

**Goals:**
- Make search visibility stateful based on upward scroll intent (hidden initially, shown after user starts scrolling up).
- Normalize search input visuals so placeholder text and entered value share the same vertical positioning.
- Match search icon tint to placeholder color.
- Improve "no channels" placeholder presentation by making color lighter, centering it on screen, and matching search input typography.

**Non-Goals:**
- Changing search/filter logic or backend data behavior.
- Redesigning ChannelList layout beyond search and empty-state visuals.
- Introducing new dependencies or replacing input components.

## Decisions

- Use existing ChannelList scroll state source to gate search visibility instead of adding new global state.
  - Alternative considered: always showing search after first scroll in any direction. Rejected because the requirement is specifically tied to upward scroll intent.
- Reuse the same typography/style token source for placeholder, entered value, and empty-state text where feasible.
  - Alternative considered: separate one-off style values for each element. Rejected due to future drift risk.
- Keep color adjustments local to ChannelList styles and theme references, avoiding hard-coded ad-hoc color values when theme tokens exist.
  - Alternative considered: fixed literal color values for quick patching. Rejected because it weakens consistency across themes and future tweaks.

## Risks / Trade-offs

- [Scroll direction detection may flicker visibility on small deltas] -> Add a minimal threshold/debounce in controller/hook logic if needed.
- [Typography parity across placeholder/value can vary by platform rendering] -> Validate on both iOS and Android and adjust lineHeight/padding pair instead of fontSize alone.
- [Centering empty state could conflict with other overlays/loading states] -> Keep centering logic conditional to the no-data-and-not-loading state.
