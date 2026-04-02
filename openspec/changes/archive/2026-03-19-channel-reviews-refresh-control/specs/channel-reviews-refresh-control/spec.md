## ADDED Requirements

### Requirement: Channel reviews list supports pull-to-refresh
The channel detail (reviews) screen SHALL provide a refresh control so that the user can refetch reviews by pulling to refresh. Because the reviews list is inverted (newest at bottom), the refresh gesture SHALL be at the bottom of the screen (user swipes up to trigger refresh).

#### Scenario: User pulls to refresh at bottom of list
- **GIVEN** the user is on the channel detail screen with reviews loaded
- **WHEN** the user performs a pull-to-refresh gesture at the bottom of the list (swipe up)
- **THEN** the app refetches reviews from the API and the list updates with the latest data

#### Scenario: Refresh indicator during refetch
- **GIVEN** the user has triggered a refresh
- **WHEN** the refetch is in progress
- **THEN** the native refresh indicator (spinner) is shown until the refetch completes

#### Scenario: Refetch uses existing controller refetch
- **GIVEN** the channel detail controller exposes a refetch function for reviews
- **WHEN** the refresh control triggers
- **THEN** the same refetch used by the controller (e.g. React Query refetch) is invoked so data stays consistent
