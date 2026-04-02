# Spec: Report loading UX

## ADDED Requirements

### Requirement: No fullscreen overlay for report loading
The channels screen SHALL NOT show a fullscreen modal or overlay with a loader when the report is loading. Loading feedback SHALL be shown in context on the reporting channel card only.

#### Scenario: User opens reporting channel
- **WHEN** user taps the reporting channel and the report is being fetched and prepared
- **THEN** no fullscreen overlay or modal with a loader is displayed

### Requirement: In-context loading only on the card that was pressed
When the report is loading, only the channel card that the user pressed SHALL show an activity indicator in place of the avatar. All other cards (including any other reporting channels) SHALL show their avatar as usual.

#### Scenario: Pressed card shows spinner in avatar slot
- **WHEN** the user tapped a reporting channel and report loading is in progress
- **THEN** that channel card shows an activity indicator in the avatar slot instead of the avatar

#### Scenario: Only the pressed card shows loading
- **WHEN** report loading is in progress for one channel
- **THEN** every other channel card (including other reporting channels) still shows its avatar in the avatar slot

### Requirement: Stable channel card layout during loading
The channel card layout SHALL NOT jump or shift when report loading starts or ends. The avatar slot SHALL reserve fixed width and height so that the title row and other content remain in the same position.

#### Scenario: No layout jump when loading starts
- **WHEN** user taps the reporting channel and loading begins
- **THEN** the title and right column (e.g. badge) of the reporting channel card do not move vertically or horizontally

#### Scenario: No layout jump when loading ends
- **WHEN** report loading finishes (success or error)
- **THEN** the title and right column of the reporting channel card do not move vertically or horizontally

### Requirement: No-viewer-app modal uses fullscreen overlay
When the channels screen shows the no-viewer-app modal (device has no app to open the report), the modal overlay SHALL be fullscreen, matching the logout modal: the backdrop SHALL extend under the status bar and navigation bar (e.g. via `statusBarTranslucent` and `navigationBarTranslucent`).

#### Scenario: No-viewer-app modal overlay is fullscreen
- **WHEN** the no-viewer-app modal is visible
- **THEN** the modal backdrop covers the entire screen including under the status bar and navigation bar, consistent with the logout modal
