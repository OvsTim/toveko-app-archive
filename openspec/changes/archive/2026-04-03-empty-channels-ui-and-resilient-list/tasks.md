## 1. Implementation

- [x] 1.1 Coerce `channelsListResponseSchema.result` to an array in `src/api/types/channel.ts` (preprocess + existing item array schema).
- [x] 1.2 Update `ChannelsEmptyState` and styles: `iconChannelsEmpty`, new copy, two-line typography and spacing per Figma.
- [x] 1.3 Confirm `ChannelsScreen` still gates empty state on `searchQuery.trim() === 0` and success path only.

## 2. Verification

- [x] 2.1 Load Channels with an account that has zero channels: new empty UI.
- [x] 2.2 Mock or point API to return `{ "result": null }` or `{ "result": {} }`: no Zod error; empty UI.
- [x] 2.3 Search with query yielding no rows: still «Результатов нет» (or current search empty copy).
