# reports-channel-view-xlsx (delta)

Delta for change xlsx-open-fallback-modal. Base spec: openspec/specs/reports-channel-view-xlsx/spec.md

## ADDED Requirements

### Requirement: Fallback when no app can open the file
When the report has been downloaded and written to a temporary file but the document viewer cannot open it (e.g. no app on the device can handle the file), the system SHALL show a modal with the message «На вашем устройстве отсутствует приложение для открытия данного файла» and a single button «ОК» that dismisses the modal. The user SHALL be able to dismiss the modal and continue using the app.

#### Scenario: Document viewer fails — no app to open file
- **WHEN** the user has pressed a reporting channel, the report has been downloaded and saved, and opening the file with the document viewer fails (e.g. no handler app installed)
- **THEN** the app SHALL display a modal containing the text «На вашем устройстве отсутствует приложение для открытия данного файла» and an «ОК» button, and SHALL close the modal when the user presses «ОК» or requests close (e.g. Android back)
