## Purpose

Define and formalize requirements for `channel-info-screen` behavior in the mobile application.

## Requirements

### Requirement: Channel Info screen layout and tabs
The system SHALL provide a Channel Info screen with a top header section and two tabs labeled exactly `Участники` and `Локации`. The top section SHALL render from `ChannelItem`-shaped data. The first tab SHALL render participant rows and the second tab SHALL render location rows.

#### Scenario: Open screen shows default tab layout
- **WHEN** the user opens Channel Info screen
- **THEN** the screen shows the top header plus tabs `Участники` and `Локации`, with `Участники` active by default

#### Scenario: User switches to second tab
- **WHEN** the user taps tab `Локации`
- **THEN** the screen switches to `Локации` content and keeps the same top header section

### Requirement: Tab implementation with React Navigation Material Top Tabs
The Channel Info screen SHALL use `@react-navigation/material-top-tabs` (and its required native tab view dependency) to render the two tabs. Tab switching SHALL use the library's default animated transitions.

#### Scenario: Tabs implemented with material-top-tabs
- **WHEN** the Channel Info screen is implemented
- **THEN** the tab bar and tab content are provided by the Material Top Tabs navigator

#### Scenario: Animated transition on tab switch
- **WHEN** the user changes active tab from `Участники` to `Локации` or back
- **THEN** the tab content transition is animated with the material-top-tabs default behavior

### Requirement: Animated tab switching and scrollable tab content
Each tab content area SHALL be scrollable independently to support longer lists.

#### Scenario: Scroll in participants tab
- **WHEN** the `Участники` list has more items than can fit on screen
- **THEN** the user can scroll vertically through `ChannelAccountItem` rows

#### Scenario: Scroll in locations tab
- **WHEN** the `Локации` list has more items than can fit on screen
- **THEN** the user can scroll vertically through `ChannelPlaceItem` rows

### Requirement: Typed mock data source for initial implementation
For this change phase, the system SHALL use local mock data typed as `ChannelItem`, `ChannelAccountItem[]`, and `ChannelPlaceItem[]` for Channel Info rendering. The screen SHALL NOT execute network API calls to fetch channel accounts or channel places.

#### Scenario: Screen renders from typed mocks
- **WHEN** Channel Info screen is rendered in this phase
- **THEN** header and tab lists are populated from local typed mock data matching API item types

#### Scenario: No channel accounts/places API calls in this phase
- **WHEN** the user opens Channel Info screen and switches tabs
- **THEN** no `channelAccounts(channelID)` or `channelPlaces(channelID)` request is sent

### Requirement: No loading or error states in first iteration
The first iteration SHALL focus on static typed data presentation and tab interaction only. The Channel Info screen SHALL NOT include dedicated loading indicators or error-state views for accounts/places datasets in this phase.

#### Scenario: Screen behavior without loading state
- **WHEN** the user opens Channel Info screen in this phase
- **THEN** the UI immediately renders typed mock content without a loading-state placeholder

#### Scenario: Screen behavior without error state
- **WHEN** the user interacts with tabs in this phase
- **THEN** the UI does not show accounts/places error banners, toasts, or retry controls

### Requirement: Screen-controller implementation boundary
The Channel Info implementation SHALL follow the Screen-Controller pattern. `useChannelInfoController` SHALL own tab state and expose typed header/list data for rendering, while the screen component remains presentational.

#### Scenario: Controller owns tab and data wiring
- **WHEN** Channel Info screen is implemented
- **THEN** tab selection state and typed mock datasets are provided by `useChannelInfoController` and consumed by the presentational screen component

### Requirement: Participants tab row shows login as primary label
The Участники tab SHALL display each participant row with the account's `login` as the primary label (title). When `login` is empty, the row SHALL show `email` as fallback so the row is never blank.

#### Scenario: Participant row shows login
- **WHEN** the Участники tab renders a row for a `ChannelAccountItem` with non-empty `login`
- **THEN** the row title SHALL display `login`

#### Scenario: Participant row fallback to email
- **WHEN** the Участники tab renders a row for a `ChannelAccountItem` with empty `login`
- **THEN** the row title SHALL display `email`

### Requirement: Collapsed header reduced spacing
When the Channel Info header is in collapsed state, the vertical spacing between the channel name and the participants count (subtitle) SHALL be reduced (e.g. 2px or 0 instead of 4px).

#### Scenario: Collapsed header tight spacing
- **WHEN** the Channel Info header is collapsed (scrolled)
- **THEN** the gap between the channel name and the participants count line SHALL be the reduced value

### Requirement: Scroll-driven header expand and collapse
The Channel Info top header section SHALL support scroll-driven expand and collapse states. When the user scrolls the active tab's list, the header SHALL transition between expanded (full layout: back, large avatar, channel name, participant count) and collapsed (compact bar: back, channel name, optional small avatar) according to scroll offset and direction. Requirements for thresholds, animation, and scroll source are defined in the channel-info-header-scroll-animation spec.

#### Scenario: Header responds to list scroll
- **WHEN** the user scrolls the list in the currently active tab (Участники or Локации)
- **THEN** the header expands or collapses according to the rules in channel-info-header-scroll-animation

#### Scenario: Tab switch and header state
- **WHEN** the user switches between Участники and Локации
- **THEN** the header state is determined by the newly active tab's list scroll position as specified in channel-info-header-scroll-animation
