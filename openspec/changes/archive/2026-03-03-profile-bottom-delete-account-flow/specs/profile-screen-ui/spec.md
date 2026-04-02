## MODIFIED Requirements

### Requirement: Profile screen content and data

The Profile screen SHALL display profile data and bottom actions per Figma node `11233:4595`. The content area SHALL include three rows with separators: `Логин`, `ID аккаунта`, and `ID клиента`.  
The bottom actions block SHALL match the following:
- a `Удаление аккаунта` row with bottom divider (`#E5E5E5`), 8px top and 12px bottom vertical paddings, and a right chevron icon,
- 20px vertical gap between the delete row and logout action block,
- a `Выйти` button styled as secondary (`#F5F5F5` background, `#0A0A0A` label),
- helper text under logout with 6px gap and `#A3A3A3` color.
Data and action handlers SHALL be supplied by the screen controller; the screen component SHALL remain presentational and SHALL NOT own business logic.

#### Scenario: Profile data rows are shown
- **WHEN** the user opens the Profile screen and profile data is available
- **THEN** the screen displays rows for `Логин`, `ID аккаунта`, and `ID клиента` with divider styling from the design

#### Scenario: Bottom actions are shown
- **WHEN** the user is on the Profile screen
- **THEN** the screen shows `Удаление аккаунта` with chevron and divider, then `Выйти` and helper text using the spacing and colors from Figma node `11233:4595`

## ADDED Requirements

### Requirement: Profile screen links to delete account screen
The Profile screen SHALL navigate to a dedicated Delete Account screen when the user taps `Удаление аккаунта`.

#### Scenario: Open delete account screen
- **WHEN** the user taps `Удаление аккаунта` on the Profile screen
- **THEN** the app navigates to the Delete Account screen

### Requirement: Delete account screen presents irreversible action context
The Delete Account screen SHALL match Figma node `11233:4657`. The content container SHALL use 20px top, 16px horizontal, and 40px bottom paddings with space-between layout.  
The warning copy SHALL use Body/Secondary style (`13px`, `20px` line-height) in three blocks with 12px vertical spacing.  
The middle warning block SHALL include a bulleted list (`•`) for each deletion consequence item.  
Bulleted lines SHALL be rendered as a two-column row (`dot` + `text`) with a small left inset from the lead line and compact vertical spacing between bullet rows.
The `Удалить аккаунт` button SHALL use destructive visual style (`#F5F5F5` background, `#DC2626` label) and remain the primary action at the bottom of the screen.

#### Scenario: Delete account information is visible
- **WHEN** the user opens the Delete Account screen
- **THEN** the screen shows three warning text blocks (including a two-column bullet list with slight left inset and tightened row spacing) and a bottom-aligned `Удалить аккаунт` button with spacing and colors matching node `11233:4657`

### Requirement: Delete account action requires confirmation modal
Tapping `Удалить аккаунт` SHALL open a confirmation modal that matches Figma node `11234:4736` (Alert Dialog in overlay).  
The modal SHALL include:
- overlay dim `rgba(0,0,0,0.16)`,
- dialog card width `280`, radius `12`, stroke `#F5F5F5`, and shadow `0 1 2 rgba(23,23,23,0.05)`,
- title `Вы действительно хотите удалить аккаунт?` with Heading/Section typography (`16px`, `24px` line-height),
- horizontal button group with 8px gap: `Да` on the left (`#F5F5F5` background, `#DC2626` label) and `Нет` on the right (`#262626` background, white label).
The `Да` button SHALL remain enabled at all times in this phase.

#### Scenario: Delete confirmation modal opens
- **WHEN** the user taps `Удалить аккаунт`
- **THEN** the app shows the confirmation modal with layout, typography, and button styling matching node `11234:4736`

#### Scenario: User cancels delete
- **WHEN** the user taps `Нет` or dismisses the modal
- **THEN** the modal closes and the user stays on the Delete Account screen

### Requirement: Delete confirmation reuses logout behavior
Confirming account deletion in the modal (`Да`) SHALL trigger the same logout flow used by `Выйти` on Profile (session logout, client query/cache clear, and navigation reset to Auth).  
This phase SHALL still NOT call account deletion APIs, SHALL NOT send analytics events, and SHALL NOT trigger Firebase token cleanup on the server.

#### Scenario: User confirms delete in phase one
- **WHEN** the user taps `Да` in the delete confirmation modal
- **THEN** the app performs the same logout flow as Profile logout and does not perform account deletion API calls, analytics events, or server-side Firebase token cleanup

### Requirement: Logout behavior remains unchanged
This change SHALL NOT modify logout behavior, side effects, or existing logout UX. The `Выйти` action on Profile SHALL keep the same behavior that exists before this change.

#### Scenario: Logout behavior is preserved
- **WHEN** the updated Profile bottom UI is released
- **THEN** tapping `Выйти` follows the same flow and outcomes as in the pre-change implementation
