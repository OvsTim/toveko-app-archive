# channels-search-input-ios-text-vertical-centering Specification

## Purpose
TBD - created by archiving change channels-search-input-ios-text-vertical-centering. Update Purpose after archive.
## Requirements
### Requirement: iOS TextInput vertical centering for typed text and placeholder
The channels header search `TextInput` SHALL render typed text and placeholder vertically centered within the fixed-height (36) control on iOS.

#### Scenario: Empty query (placeholder visible) on iOS
- WHEN channels search mode is active on iOS
- AND the query is empty
- THEN the placeholder SHALL appear vertically centered relative to the search icon inside the input wrapper

#### Scenario: Filled query (typed value) on iOS
- WHEN channels search mode is active on iOS
- AND the query has text
- THEN the entered value SHALL appear vertically centered relative to the search icon inside the input wrapper

### Requirement: Alignment-only scope
This change MUST preserve existing channels search behavior and layout structure, applying centering as a presentation fix only.

#### Scenario: Search interactions after centering update
- WHEN a user types, clears, or cancels search in channels
- THEN typing/clearing/cancel interactions remain unchanged and only the text vertical presentation differs from previous iOS rendering

