## Why

`docs/API.md` now documents unread counts and review-view cursors on `GET /channels` (§3.1) and a `POST /reviews/:channelID/seen` endpoint (§5.2). The app client types and helpers must match so features can consume the contract without ad-hoc shapes.

## What Changes

- Extend the Zod channel item schema and `ChannelItem` type with `unreadCount`, `lastSeenTimeCreated`, and `lastSeenReviewID` per §3.1.
- Add an API helper that calls `POST /reviews/:channelID/seen` with `{ reviewID, timeCreated }` and treats `204 No Content` as success (§5.2).
- Export the new function and any shared body type from the public API barrel.

## Capabilities

### New Capabilities

- `api-client-channel-reviews-cursor`: Client parsing for channel list cursor/unread fields and the reviews “seen” mutation aligned with `docs/API.md` §3.1 and §5.2.

### Modified Capabilities

- None.

## Impact

- `src/api/types/channel.ts`, `src/api/reviews.ts`, `src/api/index.ts`.
- Call sites that construct fake `ChannelItem` objects in tests or mocks may need the new fields if they rely on full parsing.
