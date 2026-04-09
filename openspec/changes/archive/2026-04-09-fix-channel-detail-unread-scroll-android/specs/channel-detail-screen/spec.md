## ADDED Requirements

### Requirement: First-unread layout estimate must include row action chrome
For `ChannelDetail` virtualized layout tables, row height estimation used by `getItemLayout` SHALL include row action chrome and map it to actual rendered button rows under the card: 0 rows, 1 row, or 2 rows, based on available review links. The estimate SHALL use card text height plus layout chrome, and SHALL avoid systematic underestimation that shifts `scrollToLocation` upward on long lists.

#### Scenario: Large list keeps first unread aligned
- **WHEN** the channel has a long list with mixed short and long review texts
- **THEN** initial scroll to first unread lands with unread divider and first unread row visible without repeated manual correction

#### Scenario: Button-row variants affect row estimate
- **WHEN** two reviews differ only by available action links so that one renders 0 button rows, one renders 1 row, and one renders 2 rows
- **THEN** the estimated layout height reflects these variants in the same order (0-row <= 1-row <= 2-row)

### Requirement: Newest-edge detection must be robust for inverted list on Android
When Channel Detail decides whether the list is at newest edge for unread finalize behavior, the implementation SHALL support Android `inverted` offset semantics in addition to existing iOS behavior. Reaching newest edge by user scroll SHALL trigger the same unread-finalize path and seen update semantics on both platforms.

#### Scenario: Android end-of-list resets unread
- **WHEN** the user scrolls to newest edge on Android with unread display count greater than zero
- **THEN** unread display count is finalized to zero and seen progression is sent using existing controller rules

### Requirement: Section date footer height is included in layout tables
The `getItemLayout` backing tables for `SectionList` SHALL include section structural cells, including the rendered date footer cell height and the reserved section header slot. The date footer height SHALL be represented as a fixed constant matching current UI, and data-row offsets SHALL account for these structural cells.

#### Scenario: Offsets include section date cells
- **WHEN** layout tables are built for multiple sections
- **THEN** each section contributes row cells plus structural cells so offsets for data rows remain consistent with rendered section date footers
