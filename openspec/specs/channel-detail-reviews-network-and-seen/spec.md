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
The controller SHALL treat first-unread entry positioning as a single bounded flow and SHALL NOT trigger additional programmatic realignment scrolls from notification stabilization, unread-strip disappearance, or equivalent post-entry lifecycle transitions when the original unread target semantics are unchanged.

#### Scenario: First-unread programmatic completion does not send newest-edge seen

- **WHEN** the list finishes a programmatic scroll to the first unread row
- **THEN** the newest-edge finalize+seen path is not invoked for that completion as if the user had reached the latest edge

#### Scenario: Stabilization transition does not enqueue re-scroll
- **GIVEN** initial first-unread positioning has completed and scroll intent is no longer `to-latest`
- **WHEN** notification/hydration stabilization updates unread-strip or badge visibility
- **THEN** controller lifecycle logic does not enqueue a second programmatic positioning scroll

### Requirement: Channel detail unread state reconciles with list badge state

Channel detail unread progression SHALL update the same canonical unread-count state that is used by channel list badge rendering for the same report channel.

#### Scenario: Seen success updates shared count

- **WHEN** a `seen` operation succeeds in channel detail
- **THEN** canonical unread count for that channel is updated once and reused by both detail and list surfaces

#### Scenario: Seen failure preserves deterministic state

- **WHEN** a `seen` operation fails after local unread consumption started
- **THEN** the system applies the defined rollback or retry reconciliation strategy without creating list/detail count divergence

### Requirement: Initial detail unread count is sourced through reconciliation

On entering channel detail, the initial unread value SHALL be resolved through shared reconciliation using list metadata, detail payload data, and pending local deltas.
For notification/deep-link entry, unread presentation SHALL run in an entry stabilization phase that survives cache/network hydration churn.
Entry-time reconciliation writes to channels cache MUST be idempotent and MUST NOT push weaker intermediate unread states back into detail if those states would invalidate an already presented unread value before stabilization is complete.

#### Scenario: Detail opens with conflicting sources

- **WHEN** list unread count and detail unread rows disagree at screen entry
- **THEN** channel detail displays the reconciled canonical unread count
- **AND** development diagnostics can describe which source won reconciliation

#### Scenario: Notification entry keeps positive unread until authoritative downshift

- **GIVEN** notification entry has presented unread count greater than zero
- **WHEN** a later hydration pass computes unread zero from a transient weaker snapshot
- **THEN** controller keeps the previously presented unread count during stabilization
- **AND** unread can drop to zero only after seen progression or authoritative stable reconciliation confirms the downshift

#### Scenario: Notification entry with cached channel does not regress after refetch

- **WHEN** channel detail opens from notification with channel row already in cache and a follow-up channels refetch completes
- **THEN** unread strip state remains stable and does not disappear from intermediate recalculation

#### Scenario: Notification entry without cached channel does not regress after hydration

- **WHEN** channel detail opens from notification and the channel row appears only after hydration
- **THEN** unread strip state converges once and stays stable through the first post-hydration reconciliation pass

### Requirement: Inline unread marker is stable against background cache updates

The inline "unread reviews" marker (the `initialUnreadReviewId`-gated strip rendered inside the reviews list) SHALL be treated as a session snapshot once it is anchored during the current screen visit.

After the marker is first anchored (i.e., `initialUnreadReviewId` transitions from `null` to a non-null review ID), background-only cache mutations — including channels list cache patches (`patchChannelUnreadCountInListCache`, `patchChannelSeenInListCache`), focus-triggered accounts refetch, or any other automatic data update that does not originate from a user-initiated action — SHALL NOT cause the marker to disappear.

The marker SHALL only be cleared or re-anchored by:
1. A user-initiated **pull-to-refresh** completing (via the existing `shouldClearUnreadMarkerAfterReviewsRefetch` refetch-end path).
2. The user **scrolling to the newest edge** while unread count is positive (`finalizeUnreadAtNewestEdge`).
3. A **channel ID change** (new screen session).

The passive clearing effect that runs when `unreadRowsForScroll.length === 0` and no refetch is in progress SHALL be guarded: if the marker is already anchored (`initialUnreadReviewId !== null`), the effect SHALL exit early without modifying state.

#### Scenario: Background channels cache patch does not remove the banner

- **GIVEN** the channel detail screen is open with an anchored inline unread marker
- **WHEN** a background cache update (e.g., `patchChannelUnreadCountInListCache` or `patchChannelSeenInListCache`) changes the channel row in the channels list query cache
- **THEN** the inline unread marker remains visible
- **AND** `initialUnreadReviewId` retains its anchored non-null value

#### Scenario: Focus-triggered refetch does not remove the banner

- **GIVEN** the channel detail screen is open with an anchored inline unread marker
- **WHEN** the screen regains focus and the channel accounts refetch runs (or any other non-reviews background fetch updates cache state)
- **THEN** the inline unread marker remains visible

#### Scenario: Manual pull-to-refresh can still clear the banner

- **GIVEN** the channel detail screen is open with an anchored inline unread marker
- **WHEN** the user performs a pull-to-refresh and the refetch completes with no unread rows remaining
- **THEN** the inline unread marker is cleared (via the refetch-end clearing path)

#### Scenario: Scroll to newest edge can still clear the banner

- **GIVEN** the channel detail screen is open with an anchored inline unread marker and a positive unread count
- **WHEN** the user manually scrolls to the newest edge and `finalizeUnreadAtNewestEdge` runs
- **THEN** the inline unread marker is cleared as part of finalization

#### Scenario: Clean channel (no unread on open) is unaffected

- **GIVEN** the channel detail screen opens and the first data load produces zero unread rows
- **WHEN** the passive clearing effect runs with `unreadRowsForScroll.length === 0` and `initialUnreadReviewId === null`
- **THEN** the effect proceeds normally (null → null, no visible change)
- **AND** the screen behaves identically to before the fix for this case

### Requirement: Manual pull-to-refresh marks seen before refetching reviews

When the user triggers **pull-to-refresh** on Channel Detail (reviews list or empty-state refresh), the app SHALL:

1. **First** (when applicable): send `POST /reviews/:channelID/seen` for the **chronologically newest** review in the **currently loaded** list (same selection as scroll-to-latest: `getLatestLoadedReview` / max time, tie-break `reviewID`), await that request to finish (success or failure), using the same throttle semantics as other `seen` paths (cancel pending merge, minimum interval between `seen` calls).
2. **Then** call `refetch` on `useReviewsByChannel` so the channel reviews query runs **after** the first `seen` attempt.
3. **After** step 2, the app SHALL read the reviews and channels rows from the query cache (after a microtask so TanStack updates apply), recompute **strict** unread rows for that channel. If `countStrictUnreadRows` is still **positive**, the app SHALL send **another** `seen` for `getLatestLoadedReview` of the current review list and await it. This covers new tail after step 1, races where `refetch()` resolves before the list cache matches the UI, and the case where baseline reconciliation has already bumped `unreadCount` back up before this step runs (so gating on server `unreadCount === 0` alone is invalid).

If there is **no** loaded review yet (empty list) or the channel row is not resolved for `seen`, the app SHALL skip step 1 and still run step 2.

#### Scenario: List had messages

- **GIVEN** the channel row is resolved and at least one review is already loaded
- **WHEN** the user pulls to refresh
- **THEN** the app issues `seen` for the current newest loaded review before starting the reviews refetch

#### Scenario: Empty list

- **GIVEN** no reviews are loaded yet
- **WHEN** the user pulls to refresh
- **THEN** the app refetches reviews without sending `seen` from this path

#### Scenario: Seen fails but refetch still runs

- **GIVEN** step 1 runs and `seen` fails (network or HTTP error)
- **WHEN** the failure is handled
- **THEN** the app still performs the reviews `refetch` afterward

#### Scenario: Route unread hint does not undo seen on refresh

- **GIVEN** navigation passed a positive `listUnreadCount` hint (e.g. from a push) and a successful pull-to-refresh `seen` has set the channels cache row to **unreadCount 0** with updated `lastSeen*`
- **WHEN** the controller merges the channel row for Channel Detail
- **THEN** the route hint MUST NOT re-apply a higher unread count over that zero (hint is disabled after successful newest-edge `seen` for pull-to-refresh and scroll-to-latest zero patches)
