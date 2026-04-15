## MODIFIED Requirements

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
