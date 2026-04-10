# Spec: Channel Detail Screen

### Requirement: Reviews loaded from API by channel

The Channel Detail screen SHALL load reviews for the channel using the existing API (GET /api/v1/app/reviews/:channelID). The screen SHALL use the route param `channelId` to request reviews. Data SHALL be typed as `ReviewItem` from the API types (e.g. `src/api/types/review.ts`). The system SHALL NOT paginate; the full response list SHALL be used.

#### Scenario: Reviews fetched on screen open

- **WHEN** the user opens the Channel Detail screen with a valid `channelId`
- **THEN** the app requests reviews for that channel (e.g. via `reviewsByChannel` or `useReviewsByChannel`) and displays the result

#### Scenario: List uses typed ReviewItem

- **WHEN** the Channel Detail screen renders review data
- **THEN** each item conforms to the `ReviewItem` type (e.g. reviewID, providerName, locationName, reviewBody, rating, createdAt, etc.) from the API contract

### Requirement: List displayed in reversed order

The reviews list SHALL be displayed in reversed order so that the newest review appears first (chat-like, newest at top). The system SHALL reverse the array returned by the API before rendering; no change to the API contract is required.

#### Scenario: Newest review first

- **WHEN** the API returns a list of reviews in any order
- **THEN** the Channel Detail screen displays them with the last item in the API response at the top of the list (newest first)

### Requirement: Review row shows info and three buttons

Each review SHALL be rendered as a row that displays review information and exactly three action buttons. The layout SHALL follow the 3-button variant from Figma (node 9855-46970). The row SHALL be a single presentational component; no branching on channel type for button count in this change.

#### Scenario: Each row has review info and three buttons

- **WHEN** the user views the Channel Detail screen with at least one review
- **THEN** each review is shown in a row with the relevant review info (e.g. provider, location, body, rating, date) and three action buttons per Figma

#### Scenario: Buttons wired to controller callbacks

- **WHEN** the review row is implemented
- **THEN** the three buttons are wired to controller callbacks (e.g. onAnswer, onCopy); callbacks MAY be no-ops or minimal in this change

### Requirement: Empty state when no reviews

When the reviews list is loaded and empty, the screen SHALL show the empty state design from Figma (node 9877-39528) instead of the list. The empty state SHALL be shown only when loading is complete and the list has zero items.

#### Scenario: Empty state on loaded empty list

- **WHEN** the reviews request has completed and the returned list is empty
- **THEN** the screen displays the empty state from Figma (node 9877-39528), not an empty list

#### Scenario: No empty state while loading

- **WHEN** the reviews are still loading
- **THEN** the screen does not show the empty state (e.g. shows a loading indicator or list area); empty state appears only after load completes with zero items

### Requirement: Screen-controller pattern

The Channel Detail screen SHALL follow the Screen–Controller pattern. A controller hook `useChannelDetailController(channelId: string)` SHALL own all state, data fetching, and derived values. The screen component SHALL be presentational: it SHALL call the controller once and render using only the returned values and callbacks. The controller SHALL resolve the current channel from the existing channels list (e.g. `useChannelsList()`) by matching `channelId` to the channel id; it SHALL use the existing reviews hook (e.g. `useReviewsByChannel`) for reviews and SHALL expose at least: channel (or null), reviews (reversed), loading state, and error state.

#### Scenario: Controller owns data and state

- **WHEN** the Channel Detail screen is implemented
- **THEN** `useChannelDetailController` provides channel, reviews (reversed), reviewsLoading, reviewsError, and the screen component holds no local state for that data

#### Scenario: Channel resolved from channels list

- **WHEN** the controller runs with a given `channelId`
- **THEN** the current channel is obtained by finding the channel in the channels list (e.g. from `useChannelsList()`) whose id matches `channelId`; no dedicated channel-by-id API is called

#### Scenario: Screen is presentational

- **WHEN** the Channel Detail screen is implemented
- **THEN** the screen component does not call the reviews API or channels API directly; it only consumes the controller return value and renders list, empty state, or loading/error

### Requirement: Resilient when channel not in list

If the `channelId` is not found in the channels list (e.g. stale list or direct navigation), the screen SHALL still attempt to load and display reviews for that channel id. The screen SHALL NOT block or show a full-screen error solely because the channel is missing from the list; it MAY show a subtle fallback or warning while still rendering the reviews list if the API returns data.

#### Scenario: Reviews shown when channel missing from list

- **WHEN** the user opens Channel Detail with a `channelId` that is not in the current channels list, and the reviews API returns one or more reviews
- **THEN** the screen displays the reviews list; it does not show a blocking error that prevents the list from being shown

### Requirement: No navigation to Channel Detail for channelType 3

The app SHALL NOT navigate to the Channel Detail screen when the user selects a channel that has `channelType` 3. When the user taps a channel with `channelType` 3 (e.g. from the Channels list or Channel Search), the app SHALL navigate to the other screen defined for type 3 channels, not to Channel Detail. Navigation to Channel Detail SHALL only occur for channels with `channelType` 1 or 2.

#### Scenario: Tap channelType 3 does not open Channel Detail

- **WHEN** the user taps a channel that has `channelType` 3 (e.g. from Channels or Channel Search)
- **THEN** the app does not navigate to the Channel Detail screen; it navigates to the screen used for type 3 channels

#### Scenario: Tap channelType 1 or 2 opens Channel Detail

- **WHEN** the user taps a channel that has `channelType` 1 or 2
- **THEN** the app navigates to the Channel Detail screen with that channel's id

### Requirement: Single non-paged reviews GET (no scroll-driven refetch)

The Channel Detail screen SHALL display all reviews from the latest successful **non-paged** `GET /api/v1/app/reviews/:channelID` response. The client SHALL NOT add pagination or cursor query parameters. The system SHALL NOT trigger supplemental reviews **GET** requests from list scroll; optional reviews refetch policy (focus, reconnect, pull-to-refresh) is defined in **`channel-detail-reviews-network-and-seen`**. A virtualized list (`SectionList` / `FlatList`) SHALL be used when many items are present.

#### Scenario: Full list from response

- **WHEN** the API returns N reviews for the channel
- **THEN** the screen displays the full set from that response in one list with no "load more" pages on the wire

#### Scenario: Scroll alone does not refetch reviews

- **WHEN** the user scrolls the reviews list without pull-to-refresh
- **THEN** that interaction alone does not cause an extra reviews GET beyond the query behavior in `channel-detail-reviews-network-and-seen`

### Requirement: Collapsed header reduced spacing
When the Channel Detail header is in collapsed state, the vertical spacing between the channel name and the participants count (subtitle) SHALL be reduced (e.g. 2px or 0 instead of 4px).

#### Scenario: Collapsed header tight spacing
- **WHEN** the Channel Detail header is collapsed (scrolled)
- **THEN** the gap between the channel name and the participants count line SHALL be the reduced value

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

For a resolved `ChannelItem` matching the screen `channelId`, a review row SHALL be treated as **unread** for scroll and counter logic when it is strictly after the seen cursor `(ChannelItem.lastSeenTimeCreated, ChannelItem.lastSeenReviewID)`: greater `timeCreated`, or equal `timeCreated` with greater `reviewID`. If `lastSeenTimeCreated` is not set or non-positive, the fallback rule MAY use `review.reviewID > ChannelItem.lastSeenReviewID`. When no channel row is found (null channel as today), the screen SHALL treat **localUnreadRowCount** as zero for banner and counter initialization and SHALL NOT run “scroll to first unread”.

#### Scenario: Unread rows match cursor

- **WHEN** the channel exists in the channels list and reviews are rendered
- **THEN** unread membership for UI uses the seen cursor `(lastSeenTimeCreated, lastSeenReviewID)` on that channel as specified

#### Scenario: Missing channel row

- **WHEN** the channel is not in the channels list
- **THEN** the unread banner does not appear and the floating unread counter is not shown based on server unread

### Requirement: Floating scroll-to-latest control

Whenever the **inverted** reviews list is not scrolled to the **latest** edge (same end state as “scroll to latest” in channel-detail-screen design notes, derived from scroll metrics—not from whether a particular row appears in `viewableItems`), the screen SHALL show a floating control matching Figma node `12763:5371`: circular pill background `#F5F5F5`, `7px` padding around a `16×16` chevron-down tinted `#0A0A0A`, and shadow `0px 1px 2px rgba(23, 23, 23, 0.05)`. **WHEN** the unread display count is greater than zero, the control SHALL also show the numeric count (product MAY use the same upper clamp rule as channel list badges for large counts). **WHEN** the unread display count is zero, the control SHALL still appear while off the latest edge, without a count badge. **WHEN** the user presses the control, the app SHALL scroll the list to the newest reviews. **WHEN** the scroll position is at that latest edge, the floating control SHALL NOT be shown. The `SectionList` SHALL use **`stickySectionHeadersEnabled={false}`** so initial `scrollToLocation` for first-unread remains aligned with virtualized section layout.

#### Scenario: Press scrolls to latest

- **WHEN** the floating control is visible and the user presses it
- **THEN** the list scrolls to the newest reviews for the inverted list

#### Scenario: Visible when scrolled away from latest

- **WHEN** the user has scrolled the list away from the latest edge
- **THEN** the floating control is shown (with a count badge only if the unread display count is greater than zero)

#### Scenario: Hidden at latest edge only

- **WHEN** the scroll position is at the latest edge
- **THEN** the floating control is not shown

#### Scenario: FAB count does not return after full unread consume

- **GIVEN** unread display count reached zero in current channel visit
- **WHEN** the user scrolls away from latest edge and back
- **THEN** the right-side FAB count does not reappear in that visit

### Requirement: Unread display count tracks server, scroll, and small-batch auto-clear

On entering the screen (or when channel + reviews become available for the channel), the **unread display count** SHALL initialize from `min(channel unreadCount, local unread row count)` per the cursor rule.

**Baseline resync** SHALL clear local “consumed” tracking and re-apply that initial value when **`channelId`**, server **`unreadCount`**, **`lastSeenReviewID`**, or the derived **effective unread total** (the same integer used for initialization) changes. The implementation SHALL NOT reset the display count solely because the reviews query returned a **new array** while the effective unread total and those server cursor fields are unchanged (avoids the badge reappearing after refetch).

**Large unread batch** (effective unread total **greater than** the small-unread threshold in implementation, currently 5): The count SHALL **not** rely on the initial viewability burst alone; decrements SHALL apply only after the user has **scrolled** and scroll deltas indicate movement **toward the latest edge** (**decreasing** `contentOffset.y` on current inverted-list builds). While that holds, as unread rows satisfy the visibility/read threshold, the display count SHALL decrement monotonically until zero.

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

When `findFirstUnreadScrollIndices` finds an unread row for the channel cursor `(lastSeenTimeCreated, lastSeenReviewID)`, the screen SHALL after layout scroll so that **first unread** (minimum `time_created_raw`, tie-break lower `reviewID`) has its **top** aligned immediately below the navigation header and below the unread banner when the banner is shown. This SHALL run whenever that target exists, not only when `unreadCount` from the API is non-zero (handles skew between list metadata and local row set). When no such row exists, no special initial scroll applies. Implementation SHALL pass the correct `SectionList` cell index to `scrollToLocation` (VirtualizedSectionList reserves one leading cell per section for the section header slot even when `renderSectionHeader` is omitted) so the scroll targets the review row, not the empty header cell.

#### Scenario: Open with unread

- **WHEN** the user opens Channel Detail with unread reviews and a matching channel row
- **THEN** the list scroll positions the first unread row just under the header (+ strip when visible) as specified

#### Scenario: First-unread scroll may retry

- **WHEN** the virtualized list has not yet mounted the first-unread cell when `scrollToLocation` runs
- **THEN** the app retries through `onScrollToIndexFailed` (or equivalent) within a bounded limit so the scroll can succeed after more cells render

#### Scenario: Divider and first unread are both visible on entry

- **GIVEN** the channel has unread reviews
- **WHEN** Channel Detail opens
- **THEN** the inline unread divider and the first unread review are both visible without manual corrective scroll

### Requirement: Screen-controller holds unread, scroll, and seen

`useChannelDetailController` SHALL own unread display count, derivation of unread rows, callbacks for list viewability / scroll-to-latest, and **`POST /reviews/:channelID/seen`** via `reviewsMarkSeen`, including batching/throttling rules in **`channel-detail-reviews-network-and-seen`**. `ChannelDetailScreen` SHALL remain presentational: no `useState` for unread count or scroll orchestration except where required for React Navigation/list ref wiring that cannot live in the controller without breaking hook rules; prefer keeping state in the controller.

#### Scenario: Controller exposes unread API

- **WHEN** `useChannelDetailController` is used
- **THEN** it exposes values and callbacks sufficient to render banner, counter, and scrolling without the screen fetching channel cursor fields directly

### Requirement: First-unread layout estimate must include row action chrome

For `ChannelDetail` virtualized layout tables, row height estimation used by `getItemLayout` SHALL include row action chrome and map it to actual rendered button rows under the card: 0 rows, 1 row, or 2 rows, based on available review links. The estimate SHALL use card text height plus layout chrome, and SHALL avoid systematic underestimation that shifts `scrollToLocation` upward on long lists.

#### Scenario: Large list keeps first unread aligned
- **WHEN** the channel has a long list with mixed short and long review texts
- **THEN** initial scroll to first unread lands with unread divider and first unread row visible without repeated manual correction

#### Scenario: Button-row variants affect row estimate
- **WHEN** two reviews differ only by available action links so that one renders 0 button rows, one renders 1 row, and one renders 2 rows
- **THEN** the estimated layout height reflects these variants in the same order (0-row <= 1-row <= 2-row)

### Requirement: Newest-edge detection must be robust for inverted list on Android

When Channel Detail decides whether the list is at newest edge for unread finalize behavior, the implementation SHALL support Android `inverted` offset semantics in addition to existing iOS behavior. Reaching newest edge by user scroll SHALL trigger the same unread-finalize path and seen update semantics on both platforms.

#### Scenario: Android end-of-list resets unread
- **WHEN** the user scrolls to newest edge on Android with unread display count greater than zero
- **THEN** unread display count is finalized to zero and seen progression is sent using existing controller rules

### Requirement: Section date footer height is included in layout tables

The `getItemLayout` backing tables for `SectionList` SHALL include section structural cells, including the rendered date footer cell height and the reserved section header slot. The date footer height SHALL be represented as a fixed constant matching current UI, and data-row offsets SHALL account for these structural cells.

#### Scenario: Offsets include section date cells
- **WHEN** layout tables are built for multiple sections
- **THEN** each section contributes row cells plus structural cells so offsets for data rows remain consistent with rendered section date footers
