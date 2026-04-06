## MODIFIED Requirements

### Requirement: Reviews list and supplemental refetch (replaces “No pagination”)

The Channel Detail screen SHALL display **all reviews** returned by the latest successful **non-paged** `GET /api/v1/app/reviews/:channelID` response. The client SHALL **not** add pagination, cursor, or page query parameters to that GET.

The screen MAY issue **supplemental refetches** of the same GET under the rules in **`channel-detail-reviews-scroll-fetch`**: **unreadCount > 0**, scroll direction **oldest → newest** on long lists, throttling, and **short-list** mount-only behavior. User-initiated pull-to-refresh MAY continue to refetch regardless of these rules, per existing behavior.

A virtualized list (`SectionList` / `FlatList`) SHALL still be used for performance when many items are present.

#### Scenario: Full list from each response

- **WHEN** a reviews GET completes successfully
- **THEN** the screen renders the full set of reviews in that response (no client-side “page” merge across different HTTP contracts)

#### Scenario: No paging parameters on GET

- **WHEN** the app requests reviews for a channel
- **THEN** the request does not include paging or cursor query parameters

#### Scenario: Supplemental refetch behavior

- **WHEN** conditions in `channel-detail-reviews-scroll-fetch` are met
- **THEN** the app MAY refetch reviews without violating the screen-controller pattern or unread baseline rules established for this screen

## REMOVED Requirements

### Requirement: No pagination

Superseded by **Reviews list and supplemental refetch**: the wire contract stays a single non-paged GET; **throttled refetch** of that GET is allowed. Explicit “load more” pages or cursor **protocol** on the URL remain out of scope.
