## Purpose

Define and formalize requirements for `report-file-actions` behavior in the mobile application.

## Requirements

Purpose: Download/share actions for a report file card.


### Requirement: Download action uploads report and shows in-card loader
When the user presses **Скачать** on a report card, the system SHALL start the report upload request. While the request is in progress, the report card icon area SHALL display a loader instead of the icon and the actions for that report SHALL be disabled. On success, the system SHALL proceed with the existing XLSX download/open flow using the produced file reference.

#### Scenario: User presses Скачать — loading then success
- **WHEN** the user presses **Скачать** and the report upload request succeeds
- **THEN** the icon is replaced by a loader during the request, actions are disabled during loading, and the app opens the resulting XLSX per the existing viewer flow

#### Scenario: User presses Скачать — request fails
- **WHEN** the user presses **Скачать** and the report upload request fails
- **THEN** the loader is removed, actions become available again, and the app surfaces an error to the user

### Requirement: Share action uploads report then opens system share sheet
When the user presses **Share** for a report, the system SHALL start the report upload request. On success, the system SHALL open the platform default share sheet for the already-produced file URI/path as a single shared file.

#### Scenario: User presses Share — success
- **WHEN** the user presses **Share** and the report upload request succeeds
- **THEN** the app opens the platform share sheet titled `Поделиться` with the produced file as a single file share

#### Scenario: User presses Share — request fails
- **WHEN** the user presses **Share** and the report upload request fails
- **THEN** the app does not open the share sheet and surfaces an error to the user

### Requirement: Produced report file name follows channel-month-year pattern
The produced XLSX file name SHALL follow the pattern `channelName_<month>_<year>.xlsx`, where:
- `channelName` is derived from the current channel name (whitespace replaced with `_`, invalid filesystem characters replaced/removed)
- `<month>` and `<year>` correspond to the report month/year (previous month relative to current date)

#### Scenario: File name for February 2026 report
- **WHEN** the report month is February 2026 for channel name `Отчёты`
- **THEN** the produced file name matches `Отчёты_февраль_2026.xlsx` (with safe sanitization applied if needed)

### Requirement: Report card layout matches review card container pattern
The report card UI SHALL follow the same container layout pattern as a review row: the file “Text box” card and a share icon column in the top row (share icon aligned to the bottom of the card), and the primary **Скачать** button in the second row with a spacer column matching the share icon column width.

#### Scenario: Report card shows share column and aligned button
- **WHEN** the Reports channel detail screen renders the report card
- **THEN** the share icon is rendered outside the text box card in a fixed-width right column and the download button row aligns with the same column spacing

### Requirement: Report title and availability date are derived from current date
The report card title and subtitle SHALL be derived from the current date:
- Title: `Отчёт за <previous-month> <year>` (previous month relative to current date)
- Subtitle: `Доступен для скачивания до 1 <next-month-in-genitive>.`

#### Scenario: Copy for 18 March 2026
- **WHEN** the current date is 18 March 2026
- **THEN** the title is `Отчёт за февраль 2026` and the subtitle is `Доступен для скачивания до 1 апреля.`
