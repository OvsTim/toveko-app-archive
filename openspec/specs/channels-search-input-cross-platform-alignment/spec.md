## Purpose

TBD

## Requirements

### Requirement: Search input layout parity across platforms
The channels header search input SHALL render with the same intended layout structure on iOS and Android, including equivalent container height, horizontal padding, corner radius, and internal element spacing.

#### Scenario: Search mode is shown on iOS
- **WHEN** the user opens search mode in channels on iOS
- **THEN** the search input uses the defined search container dimensions and spacing contract

#### Scenario: Search mode is shown on Android
- **WHEN** the user opens search mode in channels on Android
- **THEN** the search input uses the same search container dimensions and spacing contract as iOS
### Requirement: Search text and icon vertical alignment parity
The channels header search input SHALL keep search icon and query text vertically aligned within the input field on both iOS and Android so neither platform appears visually offset.

#### Scenario: Empty query state
- **WHEN** search mode is active and the query is empty
- **THEN** the search icon and placeholder text are visually aligned to the same vertical center line on both platforms

#### Scenario: Filled query state
- **WHEN** search mode is active and the query has text
- **THEN** the entered text baseline remains visually aligned with the search icon and input container on both platforms
### Requirement: Alignment-only scope
This change MUST preserve existing channels search behavior while applying cross-platform visual alignment updates.

#### Scenario: Search interactions after alignment update
- **WHEN** a user types, clears, or cancels search in channels
- **THEN** existing search interaction behavior remains unchanged and only presentation alignment differs from previous implementation
