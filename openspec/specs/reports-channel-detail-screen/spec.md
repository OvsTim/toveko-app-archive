## Purpose

TBD

## Requirements

### Requirement: Open reports channel shows reports detail screen
When the user opens a channel whose variant/type is `reporting`, the app SHALL navigate to the Reports channel detail screen and SHALL NOT automatically trigger report upload/download.

#### Scenario: User opens reporting channel
- **WHEN** the user presses a channel whose variant/type is `reporting`
- **THEN** the app navigates to the Reports channel detail screen and does not call the report upload API as part of navigation
### Requirement: Reports channel detail screen layout matches design
The Reports channel detail screen SHALL render the header and report card UI as defined in Figma (“Channel / Reports” screen), including the header title and participant subtitle, and the report card section with primary action.

The report card row that contains the report/file card and the share action SHALL:
- keep the report/file card top-aligned (`reportCardRow.alignItems = 'flex-start'`)
- align the share action icon to the bottom of the report/file card (`shareTouchable.alignSelf = 'flex-end'`)

The “upload/download” button row SHALL not be vertically stretched; it SHALL sit directly below the report/file card with the existing `gap: 4`.

#### Scenario: Screen renders header and report card
- **WHEN** the Reports channel detail screen is shown
- **THEN** the header and report card are visible and match the intended layout and typography from the design, including:
  - the report/file card top-aligned within the card row
  - the share icon aligned to the bottom of the report/file card
  - the upload/download button aligned naturally directly under the card (no vertical stretching)
### Requirement: Header matches channel header typography and interactions
The Reports channel detail header SHALL match the existing channel detail header typography and colors (same as other channel headers) and SHALL use the Figma back button sizing (32×32 touch target, chevron icon sizing per asset). Pressing the avatar SHALL navigate to `ChannelInfo` for the current channel.
Reporting avatar/icon rendering for this header and channel list SHALL use the same asset and visual style on iOS and Android.

#### Scenario: Avatar press opens ChannelInfo
- **WHEN** the user presses the header avatar on the Reports channel detail screen
- **THEN** the app navigates to `ChannelInfo` with the current `channelId`
### Requirement: Reports channel header shows the channel name
On the Reports channel detail screen, the header title SHALL display the same channel display name used elsewhere for that channel (the `name` from the resolved channel in the channels list for the current `channelId`). The title SHALL be wired through `ChannelDetailHeader`’s `channelName` prop.

#### Scenario: Header title after channels list resolves
- **GIVEN** the user opens a reporting channel and the channels list includes that channel with a non-empty `name`
- **WHEN** the Reports channel detail screen renders the header
- **THEN** the visible title text matches that channel `name`
### Requirement: Bottom info banner is positioned above system inset
The Reports channel detail screen SHALL show an info banner at the bottom with an info icon and text “Отчёт доступен только за прошлый месяц. История скачиваний пока не сохраняется.” The banner SHALL have 16px left/right margins and SHALL be positioned at `safe-area bottom inset + 6px` from the bottom edge. The icon SHALL be top-aligned relative to the text block.

#### Scenario: Bottom banner placement
- **WHEN** the Reports channel detail screen is visible
- **THEN** the info banner is visible at the bottom with 16px horizontal margins and bottom offset equal to `insets.bottom + 6`
