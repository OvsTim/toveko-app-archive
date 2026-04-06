# Spec: Channel Detail — reviews query and seen

### Requirement: Reviews query avoids focus and reconnect refetch loops

The `useReviewsByChannel` hook SHALL disable TanStack Query defaults that refetch all subscribers when the app regains focus or when the network reconnects (`refetchOnWindowFocus: false`, `refetchOnReconnect: false` for that query). The initial load SHALL still run when the query becomes enabled. User-initiated pull-to-refresh on Channel Detail SHALL continue to call the hook’s `refetch`.

#### Scenario: Scrolling does not imply a new reviews GET

- **WHEN** the user scrolls the Channel Detail reviews list without pulling to refresh
- **THEN** those gestures alone SHALL NOT trigger a reviews `GET` solely because of query focus/reconnect defaults

### Requirement: Channel accounts refetch on Channel Detail focus

`useChannelDetailController` SHALL refetch **channel accounts** (and not reviews) inside `useFocusEffect` when the Channel Detail screen gains focus, using a stable callback pattern so changing `refetch` identities after cache updates does not re-run spurious focus refetches.

#### Scenario: Focus refreshes participants source

- **WHEN** the user focuses Channel Detail
- **THEN** the channel accounts query for that channel is refetched from the network

### Requirement: Reviews seen uses POST and safe channels cache update

When recording progress to the server, the app SHALL call `POST /reviews/:channelID/seen` with body `{ reviewID, timeCreated }` (`docs/API.md` §5.2). After a successful response, the app SHALL update the **channels list** cache with `queryClient.setQueryData` for `queryKeys.channels.all` only (exact list key), adjusting `lastSeenReviewID`, `lastSeenTimeCreated`, and `unreadCount` for the matching channel row. The app SHALL NOT call `invalidateQueries` with a `['channels']` prefix that would also invalidate accounts or places queries.

#### Scenario: Seen does not fan out channels subtree refetches

- **WHEN** a `seen` request succeeds
- **THEN** the app does not invalidate queries whose keys extend `['channels', …]` beyond the list query (e.g. accounts/places for the same channel)

### Requirement: Seen is batched and throttled

The controller SHALL limit `seen` traffic:

- **Short list** (loaded review count ≤ small-unread threshold, same integer as the small-batch unread constant, currently 5): at most **one** `seen` per visit, scheduled shortly after mount when there is effective unread, using the cursor for the **maximum** `reviewID` among current server-unread rows; channels cache patch sets unread to **zero** for that channel row after success.
- **Long list**: merge row-level consumption into **debounced** sends (~450 ms) with a **minimum interval** (~1800 ms) between network `seen` calls; each payload uses the **highest** `reviewID` in the merged window; the channels cache subtracts the merged count from `unreadCount` after success.
- **Scroll-to-latest** control: sends `seen` for the newest list row, cancels pending merge timers, and respects the same minimum interval.

#### Scenario: Small channel does not send one seen per visible row

- **GIVEN** at most five reviews loaded and unreads present
- **WHEN** multiple unread rows become viewable at once
- **THEN** the app issues at most one `seen` request from the short-list path for that visit (not one per row)
