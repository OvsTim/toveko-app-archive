# Spec: align-report-item-to-top

## MODIFIED Requirements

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

