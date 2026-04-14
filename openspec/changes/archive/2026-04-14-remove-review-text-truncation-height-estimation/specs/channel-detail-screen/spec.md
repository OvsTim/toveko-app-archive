# Spec: remove-review-text-truncation-height-estimation

## MODIFIED Requirements

### Requirement: Review row shows info and three buttons
Each review SHALL be rendered as a row that displays review information and exactly three action buttons. The layout SHALL follow the 3-button variant from Figma (node 9855-46970). The row SHALL be a single presentational component; no branching on channel type for button count in this change.

Review body text in this row SHALL be rendered in full and SHALL NOT be truncated by a fixed line clamp.

#### Scenario: Each row has review info and three buttons
- **WHEN** the user views the Channel Detail screen with at least one review
- **THEN** each review is shown in a row with the relevant review info (e.g. provider, location, body, rating, date) and three action buttons per Figma

#### Scenario: Buttons wired to controller callbacks
- **WHEN** the review row is implemented
- **THEN** the three buttons are wired to controller callbacks (e.g. onAnswer, onCopy); callbacks MAY be no-ops or minimal in this change

#### Scenario: Long review body is fully visible in the card
- **WHEN** a review body exceeds four visual lines in the card text column
- **THEN** the card renders the entire review body text without fixed-line truncation

### Requirement: Row height estimates match card text width for list layout
The implementation SHALL keep `getItemLayout` / `estimateChannelDetailReviewRowHeight` (including `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` used for wrapped text) aligned with the effective card text column width so that first-unread and long-list scroll positioning do not systematically assume shorter rows than rendered when review text wraps.

For review body text, height estimation SHALL model uncapped wrapping (no four-line maximum) to stay consistent with full-text rendering.

#### Scenario: Long body text under asymmetric list padding
- **WHEN** a review has a long body that wraps in the card under the current column width
- **THEN** the estimated row height used for virtualized layout tables reflects wrapped lines consistently with that width, avoiding a large negative gap versus measured height for typical content

#### Scenario: First unread alignment remains stable with expanded bodies
- **GIVEN** a channel with unread reviews where preceding rows include long review bodies
- **WHEN** Channel Detail opens and performs initial first-unread positioning
- **THEN** the unread divider and first unread review remain visible without systematic upward miss caused by capped body-height estimation
