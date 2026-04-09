## Context

Channel Detail currently supports unread reviews rendering and seen reporting, but two UX gaps remain:
- on entry, the screen can open away from the earliest unread review;
- unread counter in the top-right can drop by multiple items at once due to merged consumption updates.

Existing specs already define global sort and seen batching, so this change narrows behavior for unread entry positioning and local counter progression.

## Goals / Non-Goals

**Goals:**
- Make channel entry deterministic: when unread exists, open at the earliest unread review.
- Keep `Непросмотренные отзывы` as an inline list row that visually separates read and unread reviews.
- Render unread marker only when unread reviews exist.
- Make unread counter progress granular: decrement by one per consumed unread review.
- Preserve current request throttling/debouncing constraints for `seen`.

**Non-Goals:**
- Reworking section/day grouping model.
- Changing server API contract or adding endpoints.
- Removing throttling/min-interval protections for network calls.

## Decisions

- Compute unread anchor from a stable ordered source and use it as the initial list position when Channel Detail opens.
  - Rationale: direct positioning guarantees that the first unread review is visible on entry.
- Keep unread marker in normal list flow as a separator row around the unread anchor (no sticky pinning behavior).
  - Rationale: the marker should remain contextual to list position and visually split read vs unread.
- Separate local unread UI decrement semantics from network batching semantics.
  - Rationale: UI can update per row for smoother feedback while network calls can stay batched/throttled for efficiency.
- Keep short-list and long-list seen transport rules, but require local unread counter updates to apply one-by-one in visual progression order.
  - Rationale: retains backend/load protection while matching expected Telegram-like UX.

## Risks / Trade-offs

- [Risk] One-by-one counter updates may increase state update frequency during fast scroll.  
  Mitigation: limit updates to true unread->seen transitions and avoid duplicate decrements per review id.
- [Risk] Initial position can drift when list data refreshes during screen entry.  
  Mitigation: derive anchor from normalized sorted reviews and compute initial position atomically with list data.

## Migration Plan

- No data migration required.
- Rollback path: restore previous entry-position/counter behavior in Channel Detail controller/list logic.

## Open Questions

- None.
