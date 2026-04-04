## Context

The axios `apiClient` already sends `Authorization` and `X-Account-Id` on non-auth requests. `channelsList` uses `GET /channels`; reviews use `GET /reviews/:channelID`. The backend contract for unread state and advancing the per-account cursor is described in `docs/API.md` §3.1 and §5.2.

## Goals / Non-Goals

**Goals:**

- Parse all channel fields documented in §3.1 so `ChannelItem` reflects the wire shape.
- Expose a thin `reviewsMarkSeen` (or equivalent) that posts the documented JSON body and completes on HTTP 204.

**Non-Goals:**

- Wiring unread badges or when to call `seen` from Channel Detail (separate UX/product work).
- Changing React Query cache invalidation rules for channels or reviews.

## Decisions

- **Zod channel item**: Require `unreadCount`, `lastSeenTimeCreated`, and `lastSeenReviewID` as in §3.1. Enrollment dates are not part of the app contract for this response.
- **Seen mutation**: Implement as `apiClient.post` with no response body handling beyond axios default success (2xx). No new axios instance configuration.
- **Types**: Keep request body fields as `reviewID` and `timeCreated` (camelCase) to match the documented JSON; path uses `channelID` as today for `reviewsByChannel`.

## Risks / Trade-offs

- **Strict parsing** → If a server omits new channel fields temporarily, list fetch will throw at parse time; mitigated by deploying client after API is updated (matches current doc).

## Migration Plan

- Ship with app release that targets the API version described in `docs/API.md`; no data migration on device.

## Open Questions

- None.
