## ADDED Requirements

### Requirement: Unread banner under stack header

When the Channel Detail screen shows the reviews list, the screen MAY render the full-width **«Непросмотренные отзывы»** strip at the **top of the screen body**, directly under the navigation header, when the **unread display count** is greater than zero, the list is **not** at the same scroll end as the floating scroll-to-latest control (`atNewestListEdge` is false), and the strip has **not** been dismissed for the visit because the user already reached that end once while unread was still positive (scrolling back up does not bring the strip back until a reset such as revisit, channel change, or count zero). When the display count is zero, the strip SHALL NOT be visible.

The strip SHALL use fill `#000000`, horizontal padding `8px`, vertical padding `4px`, and white text in **Inter 400 / 11px** matching Figma node `12763:5368`. The banner text SHALL be exactly: **Непросмотренные отзывы** (no translation keys in this change).

#### Scenario: Strip visible with unread off list end, not dismissed

- **WHEN** the unread display count is greater than zero, the list is not at `atNewestListEdge`, and the strip is not dismissed for this visit
- **THEN** the strip is visible with the exact specified copy and styling

#### Scenario: Banner hidden when caught up

- **WHEN** the unread display count reaches zero
- **THEN** the strip is not shown

#### Scenario: Strip hidden at list end (same as FAB)

- **WHEN** the scroll position is at the newest edge (floating control hidden)
- **THEN** the strip is not shown

#### Scenario: Strip stays off after reaching list end once

- **WHEN** the user reached the newest edge while unread was positive, then scrolls away from that edge
- **THEN** the strip remains hidden until a reset boundary

### Requirement: Unread definition from channel cursor

For a resolved `ChannelItem` matching the screen `channelId`, a review row SHALL be treated as **unread** for scroll and counter logic when `review.reviewID > ChannelItem.lastSeenReviewID`. When no channel row is found (null channel as today), the screen SHALL treat **localUnreadRowCount** as zero for banner and counter initialization and SHALL NOT run “scroll to first unread”.

#### Scenario: Unread rows match cursor

- **WHEN** the channel exists in the channels list and reviews are rendered
- **THEN** unread membership for UI uses `lastSeenReviewID` on that channel as specified

#### Scenario: Missing channel row

- **WHEN** the channel is not in the channels list
- **THEN** the unread banner does not appear and the floating unread counter is not shown based on server unread

### Requirement: Floating scroll-to-latest control

Whenever the **inverted** reviews list is not scrolled to the **latest** edge (same end state as “scroll to latest” in `design.md`, derived from scroll metrics—not from whether a particular row appears in `viewableItems`), the screen SHALL show a floating control matching Figma node `12763:5371`: circular pill background `#F5F5F5`, `7px` padding around a `16×16` chevron-down tinted `#0A0A0A`, and shadow `0px 1px 2px rgba(23, 23, 23, 0.05)`. **WHEN** the unread display count is greater than zero, the control SHALL also show the numeric count (product MAY use the same upper clamp rule as channel list badges for large counts). **WHEN** the unread display count is zero, the control SHALL still appear while off the latest edge, without a count badge. **WHEN** the user presses the control, the app SHALL scroll the list to the newest reviews. **WHEN** the scroll position is at that latest edge, the floating control SHALL NOT be shown. The `SectionList` SHALL use **`stickySectionHeadersEnabled={false}`** so initial `scrollToLocation` for first-unread remains aligned with virtualized section layout.

#### Scenario: Press scrolls to latest

- **WHEN** the floating control is visible and the user presses it
- **THEN** the list scrolls to the newest reviews for the inverted list

#### Scenario: Visible when scrolled away from latest

- **WHEN** the user has scrolled the list away from the latest edge
- **THEN** the floating control is shown (with a count badge only if the unread display count is greater than zero)

#### Scenario: Hidden at latest edge only

- **WHEN** the scroll position is at the latest edge
- **THEN** the floating control is not shown

### Requirement: Unread display count tracks server, scroll, and small-batch auto-clear

On entering the screen (or when channel + reviews become available for the channel), the **unread display count** SHALL initialize from `min(channel unreadCount, local unread row count)` per the cursor rule.

**Baseline resync** SHALL clear local “consumed” tracking and re-apply that initial value when **`channelId`**, server **`unreadCount`**, **`lastSeenReviewID`**, or the derived **effective unread total** (the same integer used for initialization) changes. The implementation SHALL NOT reset the display count solely because the reviews query returned a **new array** while the effective unread total and those server cursor fields are unchanged (avoids the badge reappearing after refetch).

**Large unread batch** (effective unread total **greater than** the small-unread threshold in `design.md`, currently 5): The count SHALL **not** rely on the initial viewability burst alone; decrements SHALL apply only after the user has **scrolled** and scroll deltas indicate movement **toward the latest edge** (**decreasing** `contentOffset.y` on current inverted-list builds). While that holds, as unread rows satisfy the visibility/read threshold, the display count SHALL decrement monotonically until zero.

**Small unread batch** (effective total **from 1 through** that threshold **and** the local unread id set size is **at most** the same threshold): Viewability MAY decrement rows **without** requiring a prior user scroll **or** toward-latest direction. After **scroll-to-first-unread**, a layout-settled callback MAY batch-mark all current local unread ids consumed and set the display count to zero. If index/layout retries abandon the scroll, the same batch MAY run when still eligible. A bounded **fallback delay** after list data is ready MAY run that batch if the count is still positive. Row-level decrements SHALL NOT drive the count below zero.

The display count SHALL NOT increase while channel id, server cursor fields, and effective total stay the same for the loaded snapshot.

#### Scenario: Initial count matches server

- **WHEN** the channel has `unreadCount` N and at least N rows are unread in the list (or fewer rows exist)
- **THEN** the initial displayed number matches `min(N, localUnreadRowCount)` semantics

#### Scenario: Large batch decrements while scrolling toward latest

- **WHEN** the effective unread total is above the small-unread threshold, the user scrolls toward the latest edge, and unread rows cross the read threshold
- **THEN** the displayed count decreases and does not increase until baseline resync or new server data

#### Scenario: Small batch clears without scrolling to end

- **WHEN** the effective unread total is within the small-unread threshold and local unread id count is within that bound
- **THEN** the display count MAY reach zero from auto batch / relaxed viewability without forcing a “scroll to latest edge” gesture

#### Scenario: Refetch does not resurrect badge after local clear

- **WHEN** the user has cleared the small-batch counter locally and a reviews refetch returns a new list reference but the effective unread total and server cursor fields are unchanged
- **THEN** the display count stays zero (no baseline reset from refetch alone)

### Requirement: Initial scroll to first unread below chrome

When `findFirstUnreadScrollIndices` finds an unread row for the channel cursor (`reviewID > lastSeenReviewID`), the screen SHALL after layout scroll so that **first unread** (minimum `time_created_raw`, tie-break lower `reviewID`) has its **top** aligned immediately below the navigation header and below the unread banner when the banner is shown. This SHALL run whenever that target exists, not only when `unreadCount` from the API is non-zero (handles skew between list metadata and local row set). When no such row exists, no special initial scroll applies. Implementation SHALL pass the correct `SectionList` cell index to `scrollToLocation` (VirtualizedSectionList reserves one leading cell per section for the section header slot even when `renderSectionHeader` is omitted; see `design.md` §10) so the scroll targets the review row, not the empty header cell.

#### Scenario: Open with unread

- **WHEN** the user opens Channel Detail with unread reviews and a matching channel row
- **THEN** the list scroll positions the first unread row just under the header (+ strip when visible) as specified

#### Scenario: First-unread scroll may retry

- **WHEN** the virtualized list has not yet mounted the first-unread cell when `scrollToLocation` runs
- **THEN** the app retries through `onScrollToIndexFailed` (or equivalent) within a bounded limit so the scroll can succeed after more cells render

### Requirement: Screen-controller holds unread and scroll behavior

`useChannelDetailController` SHALL own unread display count, derivation of unread rows, callbacks for list viewability / scroll-to-latest, and `TODO` + `console.log` stubs for future `seen` updates. `ChannelDetailScreen` SHALL remain presentational: no `useState` for unread count or scroll orchestration except where required for React Navigation/list ref wiring that cannot live in the controller without breaking hook rules; prefer keeping state in the controller.

#### Scenario: Controller exposes unread API

- **WHEN** `useChannelDetailController` is used
- **THEN** it exposes values and callbacks sufficient to render banner, counter, and scrolling without the screen fetching channel cursor fields directly

### Requirement: Reviews seen network deferred

The change SHALL NOT call `POST /reviews/:channelID/seen`. Where a future implementation would record reviews as seen, the code SHALL emit a `console.log` with a clear prefix (e.g. `[reviews-seen TODO]`) including `channelId`, `reviewID`, and `time_created_raw`, and SHALL include a `TODO` comment naming the deferred seen request.

#### Scenario: No seen request

- **WHEN** the user reads reviews in this change
- **THEN** no `seen` HTTP request is performed

#### Scenario: Observable stub

- **WHEN** implementation reaches a milestone where `seen` would fire
- **THEN** a log line and `TODO` are present at that code path
