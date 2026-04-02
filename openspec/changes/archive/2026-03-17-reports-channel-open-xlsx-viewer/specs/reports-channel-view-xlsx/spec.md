# reports-channel-view-xlsx

## ADDED Requirements

### Requirement: Report download and open in viewer on reporting channel press
When the user presses a channel that has variant `reporting`, the system SHALL request the standard report (GET `/reports/standard/xlsx`) using the existing API, SHALL write the response body to a temporary file, and SHALL open that file with the native document viewer (QuickLook on iOS, Intent on Android) via @react-native-documents/viewer. Non-reporting channels SHALL keep current behavior (navigate to ChannelDetail or ChannelInfo).

#### Scenario: User opens reporting channel — success
- **WHEN** the user presses a channel whose variant is `reporting` and the report request succeeds
- **THEN** the app calls the report API once, writes the XLSX to a temp file, and opens it in the OS document viewer

#### Scenario: User opens reporting channel — loading
- **WHEN** the user presses a reporting channel and the report request is in progress
- **THEN** the app SHALL show a loading state (e.g. spinner or overlay) until the file is opened or an error occurs

#### Scenario: User opens reporting channel — request fails
- **WHEN** the user presses a reporting channel and the report request fails (network or server error)
- **THEN** the app SHALL surface an error to the user (e.g. toast or inline message) and SHALL NOT navigate to ChannelInfo

#### Scenario: User opens non-reporting channel
- **WHEN** the user presses a channel whose variant is not `reporting`
- **THEN** the app SHALL navigate as today (ChannelDetail or ChannelInfo) and SHALL NOT call the report API or document viewer

### Requirement: Document viewer integration
The system SHALL use `@react-native-documents/viewer` to present the XLSX file. The file SHALL be opened with the correct MIME type (`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`) so the OS can choose an appropriate viewer.

#### Scenario: Viewer receives valid file
- **WHEN** the app opens the downloaded XLSX file with the document viewer
- **THEN** the viewer SHALL receive a file URI and the specified MIME type and the OS SHALL display the document (QuickLook on iOS, system intent on Android)
