## Context

The delete account confirmation modal currently renders with a narrow container, which compresses warning content and makes the most sensitive account action feel harder to scan. The requested change is a UI-only adjustment: increase modal width while keeping responsive safety for smaller devices and preserving existing interaction logic.

## Goals / Non-Goals

**Goals:**
- Define a simple and safe approach to widen the delete account modal.
- Keep the modal responsive so it respects small-screen margins.
- Preserve existing modal behavior, copy meaning, and callbacks.

**Non-Goals:**
- Changing delete account business logic or API calls.
- Rewriting modal component architecture or introducing a new modal library.
- Updating unrelated account/settings layouts.

## Decisions

- Increase modal container width through the existing style/config entry point used by the delete account modal.
  - Rationale: lowest-risk change with minimal blast radius and no behavior changes.
  - Alternative considered: replacing the modal component entirely; rejected as unnecessary for a width-only request.
- Keep responsive constraints by using a viewport-relative width and/or max-width with horizontal margins.
  - Rationale: prevents edge collisions on small devices while still making the modal visibly wider on common phones.
  - Alternative considered: fixed pixel width; rejected because it is fragile across screen sizes.
- Keep all interaction wiring unchanged (confirm/cancel handlers, text semantics, navigation effects).
  - Rationale: the proposal targets layout readability only.

## Risks / Trade-offs

- [Risk] Wider modal may still look tight with very large accessibility text sizes -> Mitigation: keep wrapping-safe spacing and verify with larger font settings if available.
- [Risk] A broader modal could feel oversized on some devices -> Mitigation: use max-width plus side margins to keep proportions balanced.
- [Trade-off] We optimize readability over strict visual compactness -> Mitigation: constrain width within responsive bounds.
