## 1. Filter implementation

- [x] 1.1 Ensure `filterChannels` trims the query and uses case-insensitive match (e.g. query and fields lowercased) per spec
- [x] 1.2 Ensure `filterChannels` matches against `channelName`, `locationName`, and `previewText`; empty/whitespace query returns full list

## 2. Channel Search controller

- [x] 2.1 Confirm `useChannelSearchController` uses the same channel list source as Channels (e.g. `useChannelsList`) with no search API or fetch on query change
- [x] 2.2 Confirm filtered list is derived via the shared `filterChannels(channels, searchQuery)` (or equivalent) only

## 3. UI and navigation

- [x] 3.1 Confirm Channel Search renders results with `ChannelCard` and tap opens Channel Detail with channel id
- [x] 3.2 Confirm avatar tap on a result opens Channel Info; back/cancel returns to Channels

## 4. Verification

- [x] 4.1 Add or run unit tests for `filterChannels`: case-insensitive match, trim, searchable fields, empty query returns all
- [x] 4.2 Manually verify: typing in search does not trigger network requests; same results for "хинкали" and "Хинкали"
