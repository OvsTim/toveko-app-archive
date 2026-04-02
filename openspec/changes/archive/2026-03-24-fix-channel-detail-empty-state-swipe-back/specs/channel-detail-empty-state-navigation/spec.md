## ADDED Requirements

### Requirement: Channel detail empty state preserves back navigation
The system MUST render the channel detail empty state only when review data is empty and no loading or error state is active, and SHALL preserve standard stack back navigation interactions while this state is visible.

#### Scenario: Empty state with no reviews
- **WHEN** the channel has no reviews and data is not loading and has no fetch error
- **THEN** the channel detail screen shows `ChannelDetailEmptyState` and the user can navigate back using standard stack back interactions on iOS and Android

#### Scenario: Reviews exist
- **WHEN** the channel has one or more reviews
- **THEN** the channel detail screen renders the reviews list and does not render `ChannelDetailEmptyState`
