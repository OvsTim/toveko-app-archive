## Purpose

Define and formalize requirements for `channel-detail-reviews-network-and-seen` behavior in the mobile application.

## Requirements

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

- **Short list** (loaded review count ≤ small-unread threshold, same integer as the small-batch unread constant, currently 5): at most **one** `seen` per visit, sent after unread progression reaches the last unread in that short set, using the cursor for the **maximum** `reviewID` among consumed server-unread rows; channels cache patch sets unread to **zero** for that channel row after success.
- **Long list**: merge row-level consumption into **debounced** sends (~250 ms) with a **minimum interval** (~900 ms) between network `seen` calls; each payload uses the **highest** `reviewID` in the merged window; the channels cache subtracts the merged count from `unreadCount` after success.
- **Scroll-to-latest** control: sends `seen` for the newest list row, cancels pending merge timers, and respects the same minimum interval.
- **Low-tail finalization**: when unread progression transitions into a remaining unread window of `<=2`, the controller SHALL trigger one final authoritative unread synchronization pass for that transition so UI counter state converges without manual refresh.

Unread counter presentation in Channel Detail SHALL decrement one review at a time as unread reviews are consumed in view order, even if network `seen` payloads are merged.
Local unread consumption SHALL NOT start during programmatic initial unread positioning; before initial alignment settles, the unread counter keeps entry baseline and starts decrementing only after alignment is complete.

#### Scenario: Small channel does not send one seen per visible row

- **GIVEN** at most five reviews loaded and unreads present
- **WHEN** multiple unread rows become viewable at once
- **THEN** the app issues at most one `seen` request from the short-list path for that visit (not one per row)

#### Scenario: Counter decrements by one on gradual scroll

- **GIVEN** multiple unread reviews are visible over time while user scrolls
- **WHEN** each next unread review is consumed
- **THEN** the unread counter in the top-right decreases by exactly one per consumed review
- **AND** it does not jump by 3-4 items in a single visual update for that same progression

#### Scenario: Batched request does not force batched UI decrement

- **GIVEN** long-list path merges several consumed unread reviews into one `seen` request
- **WHEN** that merged request is sent or acknowledged
- **THEN** UI unread progression remains per-review (one-by-one), while transport remains batched

#### Scenario: First visible unread can be seen without pre-scroll gate

- **GIVEN** Channel Detail opened with unread reviews
- **WHEN** the first unread review is visible on screen
- **THEN** the app can consume it for seen progression without waiting for an initial manual scroll

#### Scenario: Initial programmatic scroll does not consume unread

- **GIVEN** Channel Detail opens with unread reviews
- **WHEN** the screen performs programmatic initial scroll to the first unread item
- **THEN** visible-row callbacks during that positioning do not decrement unread counter
- **AND** unread decrement starts only after initial positioning completes

#### Scenario: Low-tail finalization resets stale remainder

- **GIVEN** unread progression reaches one or two remaining unread reviews
- **WHEN** the controller performs low-tail finalization sync
- **THEN** the unread counter resolves to the authoritative value without requiring manual refresh

#### Scenario: Finalized unread state is committed on detail exit

- **GIVEN** unread progression and finalization have completed in channel detail
- **WHEN** the user leaves channel detail and returns to channel list
- **THEN** the finalized unread state is published to canonical list badge state without requiring scroll-to-latest interaction

### Requirement: Programmatic scroll intent gates newest-edge seen

Newest-edge finalization that sends `POST /reviews/:channelID/seen` for the loaded latest review on programmatic scroll completion SHALL apply only to navigation intended to reach the **latest edge** (e.g. scroll-to-latest). Programmatic scroll to the **first unread** row SHALL NOT trigger that finalization from the programmatic scroll completion handler.

#### Scenario: First-unread programmatic completion does not send newest-edge seen

- **WHEN** the list finishes a programmatic scroll to the first unread row
- **THEN** the newest-edge finalize+seen path is not invoked for that completion as if the user had reached the latest edge

### Requirement: Channel detail unread state reconciles with list badge state

Channel detail unread progression SHALL update the same canonical unread-count state that is used by channel list badge rendering for the same report channel.

#### Scenario: Seen success updates shared count

- **WHEN** a `seen` operation succeeds in channel detail
- **THEN** canonical unread count for that channel is updated once and reused by both detail and list surfaces

#### Scenario: Seen failure preserves deterministic state

- **WHEN** a `seen` operation fails after local unread consumption started
- **THEN** the system applies the defined rollback or retry reconciliation strategy without creating list/detail count divergence

### Requirement: Initial detail unread count is sourced through reconciliation

On entering channel detail, the initial unread value SHALL be resolved through the shared reconciliation utility using available list metadata, detail payload data, and pending local deltas. For notification/deep-link entry, the unread badge visibility SHALL be gated by this entry reconciliation so intermediate unreconciled badge states are not rendered as stable UI.
The same reconciliation contract SHALL apply for both entry states: channel row already available in channels cache and channel row becoming available only after detail/network hydration.
Entry-time reconciliation writes to channels cache MUST be idempotent and MUST NOT trigger recursive render/update loops when resulting values are unchanged.

#### Scenario: Detail opens with conflicting sources

- **WHEN** list unread count and detail unread rows disagree at screen entry
- **THEN** channel detail displays the reconciled canonical unread count and records mismatch diagnostics in development mode

#### Scenario: Notification entry does not flash transient badge

- **WHEN** channel detail is opened from a push notification on iOS and reconciliation settles unread to zero
- **THEN** the unread badge is not shown transiently before being hidden

#### Scenario: Notification entry with cached channel does not recurse

- **WHEN** channel detail opens from push/deep link and channels cache already contains the target channel row
- **THEN** entry reconciliation converges without recursive cache/render updates
- **AND** the screen does not throw `Maximum update depth exceeded`

#### Scenario: Notification entry without cached channel does not recurse

- **WHEN** channel detail opens from push/deep link and channels cache receives the target channel row only after network hydration
- **THEN** entry reconciliation converges to the canonical unread state after hydration
- **AND** the screen does not throw `Maximum update depth exceeded`
