## Context

The channel reviews screen groups reports by date, but only the first date label is rendered at the top of the screen. When the list transitions to reports from another date, the layout keeps a spacer/offset without a visible label, which creates an empty gap and weakens date context while scrolling.

This change is limited to UI behavior in one screen and should preserve existing data grouping and ordering. The requirement is to keep current spacer height while replacing empty offset areas with the same date label UI already used at the top.

## Goals / Non-Goals

**Goals:**
- Render a date header whenever report items transition to a new date group.
- Reuse the existing top-date visual pattern so styling remains consistent.
- Preserve current spacing/height characteristics of group separators.

**Non-Goals:**
- Changing report grouping logic, sorting, or backend date data.
- Introducing new date formats or localization behavior.
- Refactoring unrelated parts of the channel reviews screen.

## Decisions

- Reuse the same date header component/style token path currently used for the top date rather than introducing a second date presentation.
  - Rationale: prevents UI drift and keeps one visual source of truth.
  - Alternative considered: create a separate compact in-list date separator; rejected because it would diverge from requested "same UI as top date."

- Insert a date header at each date boundary in the rendered list while retaining existing separator container height.
  - Rationale: fills the current empty offset without affecting scroll rhythm.
  - Alternative considered: remove the offset entirely; rejected because requirement explicitly keeps the existing height.

- Keep controller/data preparation behavior unchanged unless boundary metadata is missing.
  - Rationale: the issue is presentational; minimizing logic changes lowers regression risk.
  - Alternative considered: rebuilding grouped data shape for rendering; rejected as unnecessary for this scope.

## Risks / Trade-offs

- [Risk] Boundary detection could render duplicate date labels for the same group. -> Mitigation: compute date-change conditions from adjacent items/group keys and verify with mixed-date fixtures.
- [Risk] Reusing top-date styles in-list may expose spacing assumptions that only worked for a single header. -> Mitigation: keep style reuse but apply existing spacer container to preserve height contract.
- [Risk] Sticky headers or virtualization behavior might change if list item structure is altered. -> Mitigation: avoid list-level feature changes; only replace offset contents.
