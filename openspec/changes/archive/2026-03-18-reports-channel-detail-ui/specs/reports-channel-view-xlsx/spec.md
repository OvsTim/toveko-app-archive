## MODIFIED Requirements

### Requirement: Report download and open in viewer on reporting channel press
When the user presses a channel that has variant `reporting`, the system SHALL navigate to the Reports channel detail screen and SHALL NOT automatically download or open the report as part of the channel press. Non-reporting channels SHALL keep current behavior (navigate to ChannelDetail or ChannelInfo).

#### Scenario: User opens reporting channel — success
- **WHEN** the user presses a channel whose variant is `reporting`
- **THEN** the app navigates to the Reports channel detail screen and does not call the report API or document viewer as part of navigation

#### Scenario: User opens reporting channel — loading
- **WHEN** the user presses a channel whose variant is `reporting` and navigation is in progress
- **THEN** the app SHALL show the standard navigation/loading affordance for screen transition and SHALL NOT show a report download loader on the channel list item

#### Scenario: User opens reporting channel — request fails
- **WHEN** the user presses a channel whose variant is `reporting` and the Reports channel detail screen cannot be opened due to an unexpected error
- **THEN** the app SHALL surface an error to the user and SHALL NOT call the report API or document viewer

#### Scenario: User opens non-reporting channel
- **WHEN** the user presses a channel whose variant is not `reporting`
- **THEN** the app SHALL navigate as today (ChannelDetail or ChannelInfo) and SHALL NOT call the report API or document viewer

