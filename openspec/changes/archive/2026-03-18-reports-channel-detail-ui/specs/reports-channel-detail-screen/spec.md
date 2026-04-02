## ADDED Requirements

### Requirement: Open reports channel shows reports detail screen
When the user opens a channel whose variant/type is `reporting`, the app SHALL navigate to the Reports channel detail screen and SHALL NOT automatically trigger report upload/download.

#### Scenario: User opens reporting channel
- **WHEN** the user presses a channel whose variant/type is `reporting`
- **THEN** the app navigates to the Reports channel detail screen and does not call the report upload API as part of navigation

### Requirement: Reports channel detail screen layout matches design
The Reports channel detail screen SHALL render the header and report card UI as defined in Figma (“Channel / Reports” screen), including the header title and participant subtitle, and the report card section with primary action.

#### Scenario: Screen renders header and report card
- **WHEN** the Reports channel detail screen is shown
- **THEN** the header and report card are visible and match the intended layout and typography from the design

### Requirement: Header matches channel header typography and interactions
The Reports channel detail header SHALL match the existing channel detail header typography and colors (same as other channel headers) and SHALL use the Figma back button sizing (32×32 touch target, chevron icon sizing per asset). Pressing the avatar SHALL navigate to `ChannelInfo` for the current channel.

#### Scenario: Avatar press opens ChannelInfo
- **WHEN** the user presses the header avatar on the Reports channel detail screen
- **THEN** the app navigates to `ChannelInfo` with the current `channelId`

### Requirement: Bottom info banner is positioned above system inset
The Reports channel detail screen SHALL show an info banner at the bottom with an info icon and text “Отчёт доступен только за прошлый месяц. История скачиваний пока не сохраняется.” The banner SHALL have 16px left/right margins and SHALL be positioned at `safe-area bottom inset + 6px` from the bottom edge. The icon SHALL be top-aligned relative to the text block.

#### Scenario: Bottom banner placement
- **WHEN** the Reports channel detail screen is visible
- **THEN** the info banner is visible at the bottom with 16px horizontal margins and bottom offset equal to `insets.bottom + 6`

