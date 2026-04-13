## Purpose

Define and formalize requirements for `search-channel-logic` behavior in the mobile application.

## Requirements

Purpose: Local, case-insensitive channel search over the same data source as Channels.


### Requirement: Search is local only

Channel search SHALL filter the already-loaded channel list in memory. The system SHALL NOT perform any network request or API call when the user types or changes the search query. The same channel list data source used by the Channels screen SHALL be the only input to the filter.

#### Scenario: No network on query change

- **WHEN** the user types or clears the search query on the Channel Search screen
- **THEN** no HTTP request or search API is triggered; only the in-memory list is filtered

#### Scenario: Same data source as Channels

- **WHEN** the user views Channel Search results
- **THEN** the results are derived from the same channel list that the Channels screen displays (e.g. same hook or data layer), with no separate search fetch

### Requirement: Search is case-insensitive

Matching the search query against channel fields SHALL be case-insensitive. A query SHALL match a channel if the normalized (e.g. lowercased) query appears in the normalized value of any searchable field, regardless of the original casing of the query or the field.

#### Scenario: Same results for different casing

- **WHEN** the user enters "хинкали" and then "Хинкали" (or "ХИНКАЛИ")
- **THEN** the same set of channels is shown for both queries, and any channel whose name (or other searchable field) contains that word in any case is included

#### Scenario: Query matches regardless of field casing

- **WHEN** a channel has channelName "Pro.Хинкали СПб" and the user enters "пспб" or "СПБ"
- **THEN** that channel is included in the results

### Requirement: Match against channel name, location, and preview text

The filter SHALL match the trimmed search query against the channel's `channelName`, and when present, `locationName` and `previewText`. A channel SHALL be included if the query substring matches (case-insensitively) any of these fields. An empty or whitespace-only query SHALL return the full list (no filter applied).

#### Scenario: Match by channel name

- **WHEN** the user enters a substring that appears in a channel's name
- **THEN** that channel appears in the results

#### Scenario: Match by location or preview

- **WHEN** the user enters a substring that appears only in a channel's location name or preview text (and not in the channel name)
- **THEN** that channel still appears in the results

#### Scenario: Empty query shows full list

- **WHEN** the search query is empty or only whitespace
- **THEN** the list shows all channels from the same source (no filtering)

### Requirement: Same UI and navigation as channel list

The Channel Search screen SHALL use the same list item component (ChannelCard) and the same interaction and navigation patterns as the Channels screen. Tapping a channel SHALL open the Channel Detail screen with that channel's identifier. Tapping the channel avatar (when supported) SHALL open Channel Info. A back or cancel control SHALL return the user to the Channels screen. No separate UI components or navigation flows SHALL be introduced for search results.

#### Scenario: Tap channel opens Channel Detail

- **WHEN** the user taps a channel in the Channel Search results list
- **THEN** the app navigates to the Channel Detail screen with that channel's id, in the same way as from the Channels list

#### Scenario: Same card component and avatar action

- **WHEN** the user is on the Channel Search screen
- **THEN** each result is rendered with ChannelCard, and the avatar tap (if applicable) opens Channel Info as on the Channels screen

#### Scenario: Cancel or back returns to Channels

- **WHEN** the user activates the back or cancel control on the Channel Search screen
- **THEN** the app returns to the Channels screen (e.g. stack pop)
