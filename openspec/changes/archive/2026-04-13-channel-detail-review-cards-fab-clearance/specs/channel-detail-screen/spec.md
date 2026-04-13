## ADDED Requirements

### Requirement: Review card column clears the floating scroll-to-latest control

On the Channel Detail reviews list, the list content area SHALL use **greater trailing horizontal padding than leading padding** so the full review row (white card, grey action strip, and share column) sits farther from the screen’s trailing edge and clears the floating scroll-to-latest control. The white card and the share control SHALL remain flush in one horizontal block (no gap introduced only between the card column and the share column). The share column width SHALL remain fixed. The FAB position and size SHALL NOT be altered solely for this spacing.

#### Scenario: Card does not crowd the FAB

- **WHEN** the user views Channel Detail with at least one review and the scroll-to-latest control is visible
- **THEN** the row content does not sit as close to the FAB as with symmetric 16 dp horizontal padding alone; padding is applied consistently for every row

#### Scenario: Share stays aligned with the card

- **WHEN** a review row is rendered
- **THEN** the share affordance is not separated from the card by an extra horizontal margin that exists only between the card and the share column (narrowing is achieved via list trailing padding or equivalent whole-row inset)

### Requirement: Row height estimates stay consistent with narrower card text

The implementation SHALL keep `getItemLayout` / `estimateChannelDetailReviewRowHeight` (including `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` used for wrapped text) aligned with the narrower card column so that first-unread and long-list scroll positioning do not systematically assume shorter rows than rendered when review text wraps.

#### Scenario: Long body text after layout change

- **WHEN** a review has a long body that wraps in the card under the new column width
- **THEN** the estimated row height used for virtualized layout tables reflects additional wrapped lines compared to the previous wider column, avoiding a large negative gap versus measured height for typical content
