# Design: Reviews sort by time

## Context

Channel detail screen groups reviews by date key (day) and shows sections newest-day first. Section order is correct. Within each day, items are in whatever order they were pushed when iterating `c.reviews`; that order depends on API response and global `.reverse()` in the controller, so within-day order is undefined. Spec requires newest-first by creation time within each day.

## Goals / Non-Goals

**Goals:** Define a single timestamp per review and sort each section's `data` by it (descending) so within-day order is newest first, independent of API order.

**Non-Goals:** Changing API, changing section order, or sorting elsewhere (e.g. other screens).

## Decisions

- **Where to sort:** In `ChannelDetailScreen.tsx` inside the existing `sections` useMemo. After grouping by date, sort each bucket by time before building section objects. Keeps logic in one place and reuses `getReviewDateKey` timestamp convention.
- **Timestamp:** Use same as `getReviewDateKey`: `time_created_raw != null` → Unix seconds × 1000; else `new Date(createdAt).getTime()`. Reuse a small helper (e.g. `getReviewTimeMs`) so ordering and date-key stay aligned.
- **Order:** Descending (newest first) within each day to match overall “newest first” UX.

## Risks / Trade-offs

- **Invalid `createdAt`:** If `createdAt` is malformed, `Date` may yield NaN; sort would leave order arbitrary. Mitigation: existing code already uses it in `getReviewDateKey`; no new risk. Optional: fallback to 0 to put bad dates at end.
