# share-column-right-margin Specification

## Purpose
TBD - created by archiving change reviewcard-share-btn-padding. Update Purpose after archive.
## Requirements
### Requirement: Share column right inset is 16px
When a user views a review row on `ChannelDetailScreen` and the report card on `ReportsChannelDetailScreen`, the horizontal distance from the share-button column to the screen edge SHALL be 16px, matching the already-correct left side inset.

#### Scenario: ReviewRow aligns share column to right inset
- **WHEN** `ReviewRow` is rendered within the Channel Detail list
- **THEN** the share touchable column is positioned so the right space between the share column and the screen edge is 16px.

#### Scenario: Reports share column aligns share column to right inset
- **WHEN** `ReportsChannelDetailScreen` renders the report card with a share icon column
- **THEN** the share touchable column is positioned so the right space between the share column and the screen edge is 16px.

### Requirement: Adjacent card/text column stretches to fill remaining width
In both rows, the main card/text column next to the share column SHALL expand to occupy the remaining horizontal space so the share column stays aligned to the right inset.

#### Scenario: ReviewRow main column stretches next to share column
- **WHEN** the review card content is rendered next to the share touchable column
- **THEN** the card/text container expands to fill remaining width so the share column remains aligned to the right inset.

#### Scenario: Reports main column stretches next to share column
- **WHEN** the report card content is rendered next to the share touchable column
- **THEN** the file/text container expands to fill remaining width so the share column remains aligned to the right inset.

