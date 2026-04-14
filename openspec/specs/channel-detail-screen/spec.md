## Purpose

Define and formalize requirements for `channel-detail-screen` behavior in the mobile application.

## Requirements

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
Review body text in this row SHALL be rendered in full and SHALL NOT be truncated by a fixed line clamp.

#### Scenario: Each row has review info and three buttons

- **WHEN** the user views the Channel Detail screen with at least one review
- **THEN** each review is shown in a row with the relevant review info (e.g. provider, location, body, rating, date) and three action buttons per Figma

#### Scenario: Buttons wired to controller callbacks

- **WHEN** the review row is implemented
- **THEN** the three buttons are wired to controller callbacks (e.g. onAnswer, onCopy); callbacks MAY be no-ops or minimal in this change

#### Scenario: Long review body is fully visible in the card
- **WHEN** a review body exceeds four visual lines in the card text column
- **THEN** the card renders the entire review body text without fixed-line truncation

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

Whenever the inverted reviews list is not scrolled to the latest edge, the screen SHALL show the floating scroll-to-latest control. The control SHALL show the numeric unread badge whenever `displayUnreadCount > 0` and SHALL hide the badge whenever `displayUnreadCount = 0`. Badge visibility SHALL NOT be suppressed by a sticky local hide flag if effective unread baseline remains positive. Pressing the control SHALL scroll to the newest reviews. When the scroll position is at the latest edge, the floating control SHALL NOT be shown.

#### Scenario: Press scrolls to latest

- **WHEN** the floating control is visible and the user presses it
- **THEN** the list scrolls to the newest reviews for the inverted list

#### Scenario: Badge appears when off newest edge with unread
- **WHEN** the list is away from the latest edge and `displayUnreadCount` is greater than zero
- **THEN** the floating control is visible and renders the unread digits

#### Scenario: Badge hidden when unread becomes zero
- **WHEN** `displayUnreadCount` reaches zero during the current visit
- **THEN** the floating control may remain visible off-edge but without unread digits

#### Scenario: No permanent suppression while unread remains positive
- **WHEN** unread baseline remains positive after local UI transitions (including prior scrolls or dismiss-like states)
- **THEN** unread digits are shown again whenever the floating control is visible

#### Scenario: Control hidden at newest edge
- **WHEN** the scroll position reaches the latest edge
- **THEN** the floating control is not rendered

### Requirement: Unread display count tracks server, scroll, and small-batch auto-clear

On entering the screen (or when channel and reviews become available), `displayUnreadCount` SHALL initialize to `min(serverUnreadCount, localUnreadRowCount)` using the channel cursor unread definition. Baseline re-sync SHALL run only when semantic unread baseline changes (`channelId`, server unread count, seen cursor fields, or derived effective unread total). Re-fetching reviews with a new array identity but unchanged semantic baseline SHALL NOT reset or suppress `displayUnreadCount`.

When semantic unread baseline is not available yet (for example, `channel` is still unresolved), the lifecycle SHALL NOT be marked as initialized from that transient state and SHALL NOT permanently lock `displayUnreadCount` to zero. Once semantic baseline becomes available, first initialization SHALL use the effective unread baseline.

`displayUnreadCount` SHALL decrement monotonically when valid unread-consume conditions are met and SHALL be bounded to `0..effectiveUnreadTotal`. The count SHALL NOT increase during a stable baseline. For small unread batches, auto-clear behavior MAY reduce the count to zero under the existing relaxed rules. For large unread batches, decrement SHALL require valid toward-latest consumption as already defined.

The route-provided unread hint (`listUnreadCount`) SHALL be hydration-only: it MAY raise unread baseline during initial unresolved/cache-lag stage, but once semantic unread baseline has initialized for the visit, route hint SHALL be ignored for subsequent baseline recalculations. After newest-edge finalization reaches zero in the same visit, scrolling away from newest SHALL NOT restore unread from stale route hint.

#### Scenario: Baseline missing at first render does not freeze unread counter
- **GIVEN** Channel Detail first renders while channel cursor data is not yet available
- **WHEN** effective unread baseline later becomes positive after channel resolution
- **THEN** `displayUnreadCount` initializes from that effective baseline and is not stuck at zero

#### Scenario: Initial count reflects effective unread baseline
- **WHEN** channel unread metadata and local unread rows are available
- **THEN** `displayUnreadCount` starts from `min(serverUnreadCount, localUnreadRowCount)`

#### Scenario: Decrement is monotonic and bounded
- **WHEN** unread rows are consumed through valid progression
- **THEN** `displayUnreadCount` only moves downward and never below zero

#### Scenario: Stable-baseline refetch does not alter count
- **WHEN** reviews are refetched and semantic unread baseline is unchanged
- **THEN** `displayUnreadCount` is preserved (no forced reset, no forced suppression)

#### Scenario: Baseline change re-initializes lifecycle
- **WHEN** `channelId`, seen cursor, server unread count, or effective unread total changes
- **THEN** unread lifecycle state is re-synced and `displayUnreadCount` is re-derived from the new baseline

#### Scenario: Unread badge is monotonic during one visit
- **GIVEN** unread badge value has already decreased during current Channel Detail visit
- **WHEN** slow scroll or intermediate list/cache recalculations happen
- **THEN** the badge value does not increase back above the already reached lower value for this visit

#### Scenario: First hydrate from zero is not rolled back by the display high-water guard
- **GIVEN** the controller has recorded a last-emitted display count of zero after the initial effect pass
- **WHEN** baseline reconciliation raises `displayUnreadCount` from zero to the effective unread total (first semantic baseline)
- **THEN** no follow-up guard SHALL force the count back to zero solely because the new value is greater than the previous emitted zero

#### Scenario: Route hint does not resurrect unread after finalization
- **GIVEN** `displayUnreadCount` reached zero after newest-edge finalization in current visit
- **WHEN** user scrolls away from newest edge or list recomputes with unchanged semantic baseline
- **THEN** route `listUnreadCount` does not restore unread to the initial entry value

### Requirement: Initial scroll to first unread below chrome

When `findFirstUnreadScrollIndices` finds an unread row for the channel cursor `(lastSeenTimeCreated, lastSeenReviewID)`, the screen SHALL after layout scroll so that **first unread** (minimum `time_created_raw`, tie-break lower `reviewID`) has its **top** aligned immediately below the navigation header and below the unread banner when the banner is shown. This SHALL run whenever that target exists, not only when `unreadCount` from the API is non-zero (handles skew between list metadata and local row set). When no such row exists, no special initial scroll applies. Implementation SHALL pass the correct `SectionList` cell index to `scrollToLocation` (VirtualizedSectionList reserves one leading cell per section for the section header slot even when `renderSectionHeader` is omitted) so the scroll targets the review row, not the empty header cell.
Entry alignment SHALL be single-pass per semantic baseline: after the initial target is chosen, the system SHALL NOT schedule a second "cleanup" or "final" auto-scroll pass because unread strip visibility changed, unread stabilization finished, or a post-entry recalculation ran with unchanged target semantics. `onScrollToIndexFailed` retries are permitted only as bounded attempts to complete that same initial target alignment.

#### Scenario: Open with unread

- **WHEN** the user opens Channel Detail with unread reviews and a matching channel row
- **THEN** the list scroll positions the first unread row just under the header (+ strip when visible) as specified

#### Scenario: First-unread scroll may retry

- **WHEN** the virtualized list has not yet mounted the first-unread cell when `scrollToLocation` runs
- **THEN** the app retries through `onScrollToIndexFailed` (or equivalent) within a bounded limit so the scroll can succeed after more cells render

#### Scenario: Retry waits for virtualization progress
- **GIVEN** first unread target index is not measured yet
- **WHEN** `onScrollToIndexFailed` fires
- **THEN** the controller schedules delayed retry attempts and allows list measurement to progress before giving up

#### Scenario: Entry lands near oldest unread with large unread batch
- **GIVEN** Channel Detail has a long list and around 45 unread reviews
- **WHEN** user opens the screen
- **THEN** initial positioning brings the first unread block into view (divider + first unread row), without landing dozens of rows above it

#### Scenario: Divider and first unread are both visible on entry

- **GIVEN** the channel has unread reviews
- **WHEN** Channel Detail opens
- **THEN** the inline unread divider and the first unread review are both visible without manual corrective scroll

#### Scenario: Strip transition does not trigger second auto-scroll
- **GIVEN** initial first-unread positioning has already completed for the current entry baseline
- **WHEN** unread strip visibility changes during stabilization or hydration reconciliation
- **THEN** no second programmatic realignment scroll is scheduled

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

### Requirement: First-unread programmatic scroll is not newest-edge for FAB

Programmatic `scrollToLocation` that positions the list at the **first unread** row SHALL leave `atNewestListEdge` false while unread remain, and SHALL NOT trigger the «reached newest edge → finalize unread + seen» path tied to that programmatic completion alone. That path applies to scroll-to-latest (latest-edge) behavior, not to first-unread entry alignment.

#### Scenario: FAB and strip can show after entry scroll to first unread

- **GIVEN** unread display count is greater than zero and initial scroll targets first unread
- **WHEN** programmatic first-unread positioning completes
- **THEN** the screen may show the floating unread control and strip under the same rules as for any off–newest-edge state with unread

### Requirement: Section date footer height is included in layout tables

The `getItemLayout` backing tables for `SectionList` SHALL include section structural cells, including the rendered date footer cell height and the reserved section header slot. The date footer height SHALL be represented as a fixed constant matching current UI, and data-row offsets SHALL account for these structural cells.

#### Scenario: Offsets include section date cells
- **WHEN** layout tables are built for multiple sections
- **THEN** each section contributes row cells plus structural cells so offsets for data rows remain consistent with rendered section date footers

### Requirement: Review row horizontal clearance for scroll-to-latest FAB

On the Channel Detail reviews list, the list content area SHALL use **greater trailing horizontal padding than leading padding** so the full review row (white card, grey action strip, and share column) sits farther from the screen’s trailing edge and clears the floating scroll-to-latest control. The white card and the share control SHALL remain flush in one horizontal block (no gap introduced only between the card column and the share column). The share column width SHALL remain fixed. The FAB position and size SHALL NOT be altered solely for this spacing.

#### Scenario: Card does not crowd the FAB

- **WHEN** the user views Channel Detail with at least one review and the scroll-to-latest control is visible
- **THEN** the row content does not sit as close to the FAB as with symmetric 16 dp horizontal padding alone; padding is applied consistently for every row

#### Scenario: Share stays aligned with the card

- **WHEN** a review row is rendered
- **THEN** the share affordance is not separated from the card by an extra horizontal margin that exists only between the card and the share column (narrowing is achieved via list trailing padding or equivalent whole-row inset)

### Requirement: Row height estimates match card text width for list layout

The implementation SHALL keep `getItemLayout` / `estimateChannelDetailReviewRowHeight` (including `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` used for wrapped text) aligned with the effective card text column width so that first-unread and long-list scroll positioning do not systematically assume shorter rows than rendered when review text wraps.
For review body text, height estimation SHALL model uncapped wrapping (no four-line maximum) to stay consistent with full-text rendering.

#### Scenario: Long body text under asymmetric list padding

- **WHEN** a review has a long body that wraps in the card under the current column width
- **THEN** the estimated row height used for virtualized layout tables reflects wrapped lines consistently with that width, avoiding a large negative gap versus measured height for typical content

#### Scenario: First unread alignment remains stable with expanded bodies
- **GIVEN** a channel with unread reviews where preceding rows include long review bodies
- **WHEN** Channel Detail opens and performs initial first-unread positioning
- **THEN** the unread divider and first unread review remain visible without systematic upward miss caused by capped body-height estimation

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
