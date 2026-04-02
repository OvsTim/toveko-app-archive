## Context

Channel Detail uses a collapsing navigation header where the title appears in an inline/compact state while scrolling. The compact title currently does not follow the required semantic heading token and can look vertically compressed, creating visual inconsistency and making the screen feel misaligned compared with other channel surfaces.

## Goals / Non-Goals

**Goals:**
- Define a single source of truth for collapsed header title typography in Channel Detail.
- Ensure collapsed header title uses `Semantic/Heading/Section/font-size`.
- Enforce a header title height of `24` so text is not clipped and remains vertically aligned across platforms.
- Keep behavior stable for expanded header state and non-Channel Detail screens.

**Non-Goals:**
- Redesigning the full Channel Detail header layout.
- Changing API payloads, navigation routes, or business logic.
- Introducing new design tokens.

## Decisions

- Use screen-level header configuration for collapsed title styling.
  - Rationale: The issue is specific to Channel Detail collapsed header presentation, so updating header options in that screen avoids wider side effects.
  - Alternative considered: global navigation header typography override; rejected because it could regress unrelated screens.
- Reference existing semantic token naming in implementation (`Semantic/Heading/Section/font-size`) and map it to the concrete style value already used by the app theme.
  - Rationale: Keeps implementation aligned with design system language while preserving current token plumbing.
  - Alternative considered: hardcoded numeric font size; rejected because it weakens token consistency.
- Set explicit title text/container height to `24`.
  - Rationale: Explicit height avoids platform-specific auto-layout differences that can cause clipping in collapsed states.
  - Alternative considered: relying only on line-height; rejected because the reported issue is specifically height collapse.

## Risks / Trade-offs

- [Risk] Header style APIs may behave slightly differently between iOS and Android in collapsed mode -> Mitigation: verify visually on both platforms and adjust platform-specific style mapping only if required.
- [Risk] Existing custom title component (if used) may ignore navigation header style props -> Mitigation: apply token and height directly in the title component props/styles when present.
- [Trade-off] Screen-specific styling increases localized duplication -> Mitigation: keep constants/token references centralized where possible and document expectation in spec/tests.
