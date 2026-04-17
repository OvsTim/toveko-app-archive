## MODIFIED Requirements

### Requirement: Open reports channel shows reports detail screen
When the user opens a channel whose variant/type is `reporting`, the app SHALL navigate to the Reports channel detail screen and SHALL NOT automatically trigger report upload/download.

The Reports channel detail screen SHALL request reports data when it is entered for the current `channelId`, including when the user returns to the same reporting channel after leaving it.

#### Scenario: User opens reporting channel
- **WHEN** the user presses a channel whose variant/type is `reporting`
- **THEN** the app navigates to the Reports channel detail screen and does not call the report upload API as part of navigation
- **AND** the app triggers a reports data request for the opened `channelId`

#### Scenario: User re-enters the same reporting channel
- **GIVEN** the user has already opened a reporting channel and then left that screen
- **WHEN** the user enters the same reporting channel again
- **THEN** the app triggers a new reports data request for that `channelId`
