## Purpose

Define consistent channel item UI behavior and spacing for both the main channels list and channel search results.

## Requirements

### Requirement: Channel item structure is unified across list and search
The system SHALL use the same channel item visual structure in the main channels list and in channel search results.  
Each item SHALL render a single-row layout composed of avatar, channel name area, and optional unread counter area.  
The item row layout SHALL match Figma node `11189:6959` spacing rules:
- outer row: horizontal gap `6px`, left padding `16px`, fixed width `360`,
- avatar wrapper: vertical padding `8px`,
- message/content container: padding `8px 16px 8px 4px`,
- title row: horizontal gap `10px`,
- right column: fixed width `26px`, bottom padding `2px`.
The item SHALL NOT render a description/subtitle line in either surface.

#### Scenario: Main channels list renders updated item structure
- **WHEN** the user opens the channels screen
- **THEN** each channel row uses the updated single-row structure with no description/subtitle text

#### Scenario: Channel search renders updated item structure
- **WHEN** the user searches channels and result rows are shown
- **THEN** each result row uses the same updated single-row structure with no description/subtitle text

### Requirement: Channel name presentation follows updated design rules
The system SHALL render the channel name using the updated typography and spacing defined by the approved Figma channel card nodes (`11189:4796`, `11189:5945`).  
The channel name SHALL be vertically centered in the row content area and SHALL preserve one-line readability with truncation behavior for long names.

#### Scenario: Long channel name in channels list
- **WHEN** a channel in the main list has a long name that exceeds available width
- **THEN** the name is shown as a single line with truncation, without overlapping avatar or unread badge areas

#### Scenario: Long channel name in channel search results
- **WHEN** a channel search result has a long name that exceeds available width
- **THEN** the name is shown as a single line with truncation, matching the same behavior as the main channels list

### Requirement: Unread counter badge follows updated variant behavior
The system SHALL render unread counter styling, placement, and sizing according to the updated channel item variants from Figma.  
When unread count is greater than zero, the item SHALL show a right-side unread badge with centered counter text.  
The unread badge SHALL keep counter digits fully visible for one-digit, two-digit, and three-digit values, and SHALL NOT replace visible digits with ellipsis.  
Unread badge spacing SHALL match Figma node `11189:6959`:
- badge height `20px`,
- badge horizontal padding `6px` (left/right),
- pill corner radius `9999px`,
- right-column internal gap `6px`.
When unread count is zero or absent, the unread badge SHALL NOT be rendered.

#### Scenario: Channel row with unread messages
- **WHEN** a channel row is rendered with a positive unread count
- **THEN** the row shows the unread badge in the right column with centered counter text and spacing that matches node `11189:6959`

#### Scenario: One to three digits remain readable
- **WHEN** unread counters with one-digit, two-digit, and three-digit values are rendered
- **THEN** badge text shows full numeric values without ellipsis in both channels list and channel search rows

#### Scenario: Channel row without unread messages
- **WHEN** a channel row is rendered with unread count equal to zero or missing
- **THEN** the row does not show the unread badge and keeps stable row alignment

### Requirement: Avatar sizing is updated without avatar logic changes
The system SHALL apply updated avatar size dimensions from the approved channel card variants in both main channels list items and channel search result items.  
The system SHALL NOT change avatar selection logic, fallback logic, or initials rendering logic as part of this change.

#### Scenario: Simple variant applies new avatar size
- **WHEN** a simple variant channel row is rendered
- **THEN** the avatar uses the updated size dimensions and keeps the pre-existing avatar logic behavior

#### Scenario: Multi variant applies new avatar size
- **WHEN** a multi variant channel row is rendered
- **THEN** the avatar uses the updated size dimensions and keeps the pre-existing avatar logic behavior
