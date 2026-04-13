## Purpose

Define and formalize requirements for `ios-tabs-swipe-back` behavior in the mobile application.

## Requirements

### Requirement: iOS Swipe-to-go-back from Tabs
The system SHALL allow users on iOS devices to use the standard swipe-to-go-back gesture when navigating away from the Tabs screen to the previous screen in the stack (e.g., the Reviews screen).

#### Scenario: User swipes back from Tabs screen on iOS
- **WHEN** the user is on the Tabs screen and it was pushed onto a stack (e.g., from the Reviews screen)
- **THEN** swiping from the left edge of the screen SHALL navigate the user back to the previous screen
