# Delta: Channel Detail Screen

### Requirement: Inline unread marker re-anchors after refetch when the review set grows

The Channel Detail reviews list SHALL keep the inline **«Непросмотренные отзывы»** marker aligned with the **current first unread review** for the channel cursor, not a stale row from before data refresh.

When reviews are **successfully** reloaded (including pull-to-refresh) and the loaded set’s **maximum `reviewID`** is strictly greater than the maximum from the **previous settled** load for the same `channelId`, and at least one review row is still **unread** per existing cursor rules, the implementation SHALL recompute the marker anchor from the same first-unread resolution used on cold entry (`firstUnreadScrollTargetRaw` semantics: oldest unread by `time_created_raw`, tie-break lower `reviewID`, in the list’s section order used for scrolling).

When the maximum `reviewID` does not increase after refresh, the marker anchor SHALL NOT be reset solely because the list re-rendered or the cache was swapped.

Re-anchoring SHALL NOT by itself schedule a second **entry** programmatic `scrollToLocation` to first unread after the initial visit alignment has already completed; existing single-pass entry scroll requirements remain.

#### Scenario: New tail after refresh moves the strip

- **GIVEN** the user is on Channel Detail with unread reviews and the inline strip is shown on the correct first-unread row
- **WHEN** a refetch completes and new reviews appear with `reviewID` greater than any ID present before that refetch
- **THEN** the inline strip is rendered adjacent to the row that is now the first unread review for the cursor

#### Scenario: Refresh without new IDs keeps the anchor

- **GIVEN** the inline strip anchor is set
- **WHEN** a refetch completes and the set of `reviewID` values has the same maximum as before the refetch
- **THEN** the strip remains on the same review row as before the refetch (no jump)

#### Scenario: No unread after growth

- **GIVEN** after refetch the cursor implies no unread rows remain
- **WHEN** the list updates
- **THEN** the inline strip is not shown under existing unread visibility rules

#### Scenario: No duplicate entry scroll

- **GIVEN** initial first-unread entry alignment has already finished for this visit
- **WHEN** re-anchoring runs because `maxReviewID` increased after refresh
- **THEN** the app does not perform an additional entry-style first-unread `scrollToLocation` solely for that re-anchor

### Requirement: Re-anchor avoids a one-frame strip disappearance

When the inline unread marker must move after a reviews refetch (same rules as above), the implementation SHALL update `initialUnreadReviewId` (and the stored scroll indices) **directly** to the new first-unread target when unread rows remain, instead of clearing the anchor to `null` and relying on a follow-up effect to re-seed. If the new target matches the current anchor (same `reviewID` and same section/item indices), the implementation SHALL **not** force a state update solely for re-anchor.

#### Scenario: No flash on re-anchor

- **GIVEN** a refetch completes and the first-unread row identity or indices change
- **WHEN** the UI applies the new anchor
- **THEN** the strip does not disappear for an intermediate frame solely because anchor state was cleared before being set again

### Requirement: Push / provisional cursor does not stick the wrong inline anchor

When `channel` is the **provisional** list-hint row (`lastSeenReviewID` and `lastSeenTimeCreated` both zero) and later resolves to a **real** channel cursor from the channels cache, the inline first-unread anchor SHALL be updated **once** to match the current `firstUnreadScrollTargetRaw` for the real cursor (direct set, no null intermediate). The first completion of **reviews** refetch-only (`refetchOnMount` / background refetch) SHALL NOT run the generic “re-anchor after refetch” settlement, so it does not fight entry seeding; subsequent refetch completions MAY run that settlement under existing rules.
