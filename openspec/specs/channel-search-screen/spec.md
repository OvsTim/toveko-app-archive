## Purpose

Define and formalize requirements for `channel-search-screen` behavior in the mobile application.

## Requirements

### Requirement: Navigate to Channel Search from Channels

From the Channels screen, the user SHALL be able to open the Channel Search screen by tapping the search bar in the header. The search bar on Channels SHALL act as a tap target only (no typing or filtering on Channels); tapping it SHALL push the Channel Search screen onto the stack.

#### Scenario: Tap search bar opens Channel Search

- **WHEN** the user taps the search bar in the Channels header
- **THEN** the Channel Search screen is pushed onto the stack and displayed

#### Scenario: No inline search on Channels

- **WHEN** the user is on the Channels screen
- **THEN** the search bar does not accept focus for typing; the Channels list shows the full channel list (no client-side filter by search query on Channels)

### Requirement: Channel Search screen entry and header

The Channel Search screen SHALL display a header that includes a search input with placeholder "Поиск по названию" and SHALL auto-focus the search input when the screen is shown. The header SHALL provide a back or cancel control (e.g. "Отмена" or back chevron) that returns the user to the Channels screen.

#### Scenario: Search input is auto-focused

- **WHEN** the Channel Search screen is displayed
- **THEN** the search input receives focus and the keyboard is shown (or can be shown) for typing

#### Scenario: Back or cancel returns to Channels

- **WHEN** the user activates the back or cancel control on the Channel Search screen
- **THEN** the stack pops and the Channels screen is displayed

### Requirement: Channel Search results list

The Channel Search screen SHALL display a list of channels filtered by the current search query. The list SHALL use the same list item component as the Channels screen (ChannelCard). Filtering SHALL match the query against channel name, location name, and preview text (case-insensitive). When the search query changes, the list SHALL update to show only matching channels.

#### Scenario: List shows matching channels

- **WHEN** the user has entered a search query that matches one or more channels
- **THEN** the list displays those channels as ChannelCard items

#### Scenario: List updates on query change

- **WHEN** the user changes the search query text
- **THEN** the list updates to show only channels that match the new query

### Requirement: Channel Search empty state

When the search text is empty or when no channels match the search query, the Channel Search screen SHALL show an empty state with the copy "Результатов нет" (and SHALL NOT show the full channel list in that case). When there are matching results, the screen SHALL show the list and SHALL NOT show the empty state.

#### Scenario: Empty state when no results

- **WHEN** the user has entered a search query and no channels match
- **THEN** the screen displays the empty state with text "Результатов нет"

#### Scenario: Empty state when query is empty

- **WHEN** the search input is empty (no query text)
- **THEN** the screen displays the same empty state with text "Результатов нет"

#### Scenario: List when there are results

- **WHEN** the search query matches at least one channel
- **THEN** the screen displays the list of matching ChannelCard items and does not show the empty state

### Requirement: Open channel from Channel Search

When the user taps a channel item (ChannelCard) on the Channel Search screen, the app SHALL navigate to the Channel Detail screen with the tapped channel's identifier, in the same way as when opening a channel from the Channels screen.

#### Scenario: Tap result opens Channel Detail

- **WHEN** the user taps a channel in the Channel Search results list
- **THEN** the ChannelDetail screen is pushed with the corresponding channelId and displayed

### Requirement: Shared channel list and filter

The channel list data and the filter-by-query logic SHALL be shared between the Channels screen and the Channel Search screen. The Channels screen SHALL display the full list (no query). The Channel Search screen SHALL display the list filtered by the user's search query. There SHALL be a single source of truth for the channel list and filter logic (e.g. shared module or hook).

#### Scenario: Same data source for both screens

- **WHEN** the user views the Channels list or the Channel Search results
- **THEN** both lists are derived from the same channel list and the same filter rules apply for Channel Search

### Requirement: Channel Search screen and controller

The Channel Search screen SHALL follow the Screen–Controller pattern: a dedicated controller hook (useChannelSearchController) SHALL own search query state, derived filtered channels, and actions (goBack, openChannel). The Channel Search screen component SHALL be presentational and SHALL only consume the controller and render layout, list, and empty state.

#### Scenario: Controller owns search state and actions

- **WHEN** the Channel Search screen is implemented
- **THEN** useChannelSearchController provides searchQuery, setSearchQuery, filteredChannels, goBack, and openChannel; the screen component does not hold search or filter state
