## Purpose

Define and formalize requirements for `reports-channel-view-xlsx` behavior in the mobile application.

## Requirements

Purpose: When the user taps a reporting channel, the app downloads the standard report XLSX and opens it in the native document viewer. (See openspec/changes/archive for change history.)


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

### Requirement: Document viewer integration
The system SHALL use `@react-native-documents/viewer` to present the XLSX file. The file SHALL be opened with the correct MIME type (`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`) so the OS can choose an appropriate viewer.

#### Scenario: Viewer receives valid file
- **WHEN** the app opens the downloaded XLSX file with the document viewer
- **THEN** the viewer SHALL receive a file URI and the specified MIME type and the OS SHALL display the document (QuickLook on iOS, system intent on Android)

### Requirement: Fallback when no app can open the file
When the report has been downloaded and written to a temporary file but the document viewer cannot open it (e.g. no app on the device can handle the file), the system SHALL show a modal with the message «На вашем устройстве отсутствует приложение для открытия данного файла» and a single button «ОК» that dismisses the modal. The user SHALL be able to dismiss the modal and continue using the app.

#### Scenario: Document viewer fails — no app to open file
- **WHEN** the user has pressed a reporting channel, the report has been downloaded and saved, and opening the file with the document viewer fails (e.g. no handler app installed)
- **THEN** the app SHALL display a modal containing the text «На вашем устройстве отсутствует приложение для открытия данного файла» and an «ОК» button, and SHALL close the modal when the user presses «ОК» or requests close (e.g. Android back)
