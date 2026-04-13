## Purpose

Define and formalize requirements for `channel-detail` behavior in the mobile application.

## Requirements

### Requirement: Swipe back gesture on Empty State
The system SHALL support the native swipe back gesture on the `ChannelDetail` screen when there are no reviews and the empty state is displayed.

#### Scenario: User swipes back from empty state
- **WHEN** the `ChannelDetailScreen` displays the `ChannelDetailEmptyState` component
- **THEN** the screen SHALL use a scrollable container (e.g. ScrollView) to ensure gestures are properly intercepted and routed to the navigation stack
- **THEN** the user SHALL be able to swipe from the left edge of the screen to go back to the previous screen
