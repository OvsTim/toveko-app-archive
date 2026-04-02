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

### Requirement: No pagination

The Channel Detail screen SHALL display all reviews returned by the API in a single list. The system SHALL NOT implement pagination, cursor-based loading, or "load more" in this change. A virtualized list (e.g. FlatList) SHALL be used for performance when rendering many items.

#### Scenario: Full list without load more

- **WHEN** the API returns N reviews for the channel
- **THEN** the screen displays all N reviews in one list with no pagination or "load more" control

### Requirement: Collapsed header reduced spacing
When the Channel Detail header is in collapsed state, the vertical spacing between the channel name and the participants count (subtitle) SHALL be reduced (e.g. 2px or 0 instead of 4px).

#### Scenario: Collapsed header tight spacing
- **WHEN** the Channel Detail header is collapsed (scrolled)
- **THEN** the gap between the channel name and the participants count line SHALL be the reduced value
