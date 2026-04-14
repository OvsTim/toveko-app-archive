# Delta: Channel Detail Reviews Network and Seen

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
