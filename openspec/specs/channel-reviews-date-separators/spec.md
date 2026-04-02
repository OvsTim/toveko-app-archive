## Purpose

Define how date separators are rendered in the channel reviews list so date group boundaries remain clear and visually consistent.

## Requirements

### Requirement: Date separator is rendered for each report date group
The channel reviews screen SHALL render a date separator for every visible report group date, including transitions between consecutive date groups in the list.

#### Scenario: Initial date group label
- **WHEN** the channel reviews screen renders reports and the first group has date D1
- **THEN** the UI shows a date separator labeled with D1 using the standard date-header presentation

#### Scenario: Date transition label
- **WHEN** the rendered report list transitions from date D1 to a later group date D2
- **THEN** the offset area at that transition renders a date separator labeled with D2 instead of empty space

### Requirement: Date separator preserves existing offset height contract
The channel reviews screen SHALL keep the existing vertical offset height between date groups while replacing empty separator content with a date label.

#### Scenario: Separator height unchanged
- **WHEN** reports from different dates are displayed with at least one date transition
- **THEN** the vertical space occupied by each transition separator remains the same height as before this change
- **AND** the separator content displays the date label within that same space

### Requirement: Date separator uses the same visual style as top date header
Date separators rendered between report groups SHALL use the same UI style pattern as the date shown at the top of the channel reviews screen.

#### Scenario: Visual consistency
- **WHEN** a user compares the top date header and an in-list date separator
- **THEN** typography, color treatment, and container style follow the same UI pattern
