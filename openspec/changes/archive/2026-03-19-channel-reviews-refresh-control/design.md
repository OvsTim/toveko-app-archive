# Design: Channel reviews refresh control

## Context
Channel detail screen (`ChannelDetailScreen`) shows reviews in an inverted `SectionList` (newest at bottom). The controller (`useChannelDetailController`) already uses `useReviewsByChannel` and exposes `refetch`; it does not currently expose a dedicated "is refetching" flag. React Native's `RefreshControl` is used elsewhere (e.g. Channels list) with `refreshing` and `onRefresh`.

## Goals / Non-Goals
- **Goals:** Add `RefreshControl` to the reviews `SectionList`; trigger refetch on pull; show spinner while refetching. For an inverted list, the pull gesture is at the bottom (swipe up).
- **Non-Goals:** No new dependencies; no change to API or data shape; no infinite scroll or pagination.

## Decisions
- **Use React Native `RefreshControl`:** Same as Channels screen. Pass `refreshControl={<RefreshControl refreshing={…} onRefresh={…} />}` to `SectionList`. No custom component.
- **Refreshing state:** Use React Query's `isFetching` from `useReviewsByChannel` so the spinner is shown whenever a fetch is in progress (including background refetch). Expose it from the controller as e.g. `reviewsRefetching` and use it for the `refreshing` prop.
- **Refetch target:** Call the same `refetch` from the controller so we reuse the existing query and avoid duplicate requests.

## Risks / Trade-offs
- [Inverted list + RefreshControl] On some Android versions the refresh indicator can appear at the "wrong" end; we accept platform default for inverted ScrollView/List. Mitigation: test on both platforms; if needed, document or add a small note in code.

## Migration Plan
None. In-app only; no API or config changes.

## Open Questions
None.
