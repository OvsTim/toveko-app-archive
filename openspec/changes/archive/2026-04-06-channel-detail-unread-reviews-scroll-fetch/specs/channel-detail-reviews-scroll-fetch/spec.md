# Spec delta: Channel Detail — reviews refetch on unread scroll

## ADDED Requirements

### Requirement: Unread-gated refetch only

Supplemental review fetches for Channel Detail SHALL be implemented **only** as a **refetch** of the existing `GET /reviews/:channelID` query (no extra path, no paging parameters). Such a refetch SHALL run **only** when the resolved channel’s **`unreadCount`** is **greater than zero** . When `unreadCount` is zero or the channel row is missing, the app SHALL NOT schedule these supplemental refetches (pull-to-refresh MAY remain user-initiated separately).

#### Scenario: No supplemental refetch when caught up on server

- **GIVEN** the channel has `unreadCount === 0`
- **WHEN** the user scrolls oldest → newest on a long list
- **THEN** the app does not trigger supplemental refetch for that scroll behavior

#### Scenario: Supplemental refetch allowed when server says unread

- **GIVEN** the channel has `unreadCount > 0`
- **WHEN** short-list mount rules or long-list scroll rules (below) fire
- **THEN** the app MAY call the existing reviews refetch for that channel

### Requirement: Scroll direction — oldest toward newest only

On a **long** reviews list (see short-list requirement), a supplemental refetch SHALL be considered **only** when the user has scrolled such that content moves **from older reviews toward newer** ones — matching the inverted list’s **toward-latest** direction already used for unread consumption (`contentOffset.y` **decreases** on user-driven scroll from a prior offset). The app SHALL NOT trigger supplemental refetch from scroll gestures that move **toward older** content only.

#### Scenario: Toward older does not refetch

- **GIVEN** a long list and `unreadCount > 0`
- **WHEN** the user scrolls in the toward-older direction without a toward-newest intent in the same throttling window
- **THEN** no supplemental refetch is triggered solely by that motion

### Requirement: Throttling and single flight

The implementation SHALL avoid tight loops: **at most one** supplemental refetch **in flight** at a time, and a **minimum interval** between supplemental refetch **attempts** (concrete duration in implementation, on the order of tens of seconds unless product revises). Rapid scroll events SHALL not enqueue multiple concurrent refetches.

#### Scenario: Scroll spam does not burst the network

- **GIVEN** `unreadCount > 0` and a long list
- **WHEN** the user flicks the list repeatedly in the toward-newest direction within the minimum interval
- **THEN** the app issues at most one supplemental refetch per throttle window (and never overlapping in-flight duplicates)

### Requirement: Short list — mount-only refetch

The app SHALL treat the list as a **short list** when **either**:

1. The number of loaded reviews is **less than or equal to** a small cap (implementation uses a fixed small integer, e.g. **5**, consistent with existing small-unread batch constants where practical), **or**
2. The reviews list is **not vertically scrollable** (viewport height covers content, within a small pixel tolerance consistent with existing newest-edge detection).

**Short-list mode:** After the screen has mounted and reviews data is eligible, the app SHALL perform **at most one** supplemental refetch if `unreadCount > 0`. It SHALL **not** attach scroll-driven supplemental refetch for that visit on a short list.

#### Scenario: Few rows, unread on server — one refetch, no scroll refetch

- **GIVEN** `unreadCount > 0` and three reviews loaded and the list is not scrollable (or count ≤ cap)
- **WHEN** the user opens Channel Detail and later scrolls (if any)
- **THEN** at most one supplemental refetch runs after mount; scrolling does not trigger additional supplemental refetches

#### Scenario: Long scrollable list uses scroll path

- **GIVEN** `unreadCount > 0`, review count above the cap, and the list scrolls vertically
- **WHEN** the user scrolls oldest → newest beyond throttle rules
- **THEN** supplemental refetch MAY occur on that path (and not only at mount)

### Requirement: HTTP contract unchanged

The client SHALL **not** add pagination query parameters to `GET /reviews/:channelID`. Each successful response continues to represent the **full** current review set for the channel as today; supplemental refetches **replace** the query result for the channel per existing client caching rules.

#### Scenario: No cursor query params

- **WHEN** any supplemental refetch runs
- **THEN** the request path and parameters match the existing non-paged reviews GET
