## Purpose

Define required Android-safe bottom inset behavior so fixed bottom action areas remain visible and tappable above system navigation bars.

## Requirements

### Requirement: Bottom actions remain visible above Android navigation bar
The system SHALL render fixed bottom action areas above the Android system navigation bar so that action controls remain fully visible and tappable when three-button navigation is enabled.

#### Scenario: Android three-button navigation on list screen
- **WHEN** a user opens a list screen that has fixed bottom actions and the device uses three-button navigation
- **THEN** the bottom action area is displayed above the system navigation bar without overlap

### Requirement: Bottom inset handling is conditional and non-disruptive
The system SHALL apply additional bottom spacing only as needed for Android system navigation insets and SHALL preserve existing layout behavior on platforms or modes where extra inset is not required.

#### Scenario: Android gesture navigation or iOS
- **WHEN** a user opens the same screen on iOS or on Android gesture navigation
- **THEN** the layout remains visually consistent without unnecessary extra bottom gap

### Requirement: Reusable inset pattern for affected list screens
The system SHALL use a consistent inset-application pattern for all list screens identified as having fixed bottom actions to avoid per-screen divergence.

#### Scenario: Multiple affected screens
- **WHEN** developers apply the fix across identified list screens with bottom actions
- **THEN** each screen follows the same inset strategy and passes the same overlap acceptance checks
