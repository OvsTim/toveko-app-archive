## Why

The Channels list empty state should match the current product frame in Figma, and the channels list request must not surface a Zod validation error when the API returns a non-array `result` (for example `null` or an object). Users should see the same empty experience as for a true empty list.

## What Changes

- Replace the no-channels empty UI on the Channels screen with the Figma layout: unplugged-connection icon (`icon-channels-empty`), heading «Каналы не подключены», supporting line «Обратитесь к вашему менеджеру». Search mode, the “no search results” state, and header behavior stay unchanged.
- Normalize `GET /channels` parsing so `result` is treated as an empty array whenever the payload is not a JSON array (coerce before validating channel items).

## Capabilities

### New Capabilities

- `channels-list-response-normalization`: Behavior for parsing the channels list API when `result` is missing or not array-shaped.

### Modified Capabilities

- `channel-list-search-ui`: No-channels empty-state copy and structure updated to match Figma `12735:4382`; search-empty and scroll/search rules unchanged.

## Impact

- `src/api/types/channel.ts`, `src/screens/Channels/ChannelsEmptyState.tsx`, `ChannelsEmptyState.styles.ts`, `src/assets/icons/icon-channels-empty.png`, `src/assets/icons/index.ts`
- Spec delta under this change for `channel-list-search-ui`; new delta spec `channels-list-response-normalization`
