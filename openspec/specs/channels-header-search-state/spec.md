## Purpose

Define required behavior for the channels header initial/search states, including stable shell height and consistent search icon usage.

## Requirements

### Requirement: Header supports initial and search modes
The channels screen header SHALL render an initial mode by default and SHALL switch to search mode when the user presses the search action.

#### Scenario: Default mode on first render
- **WHEN** the channels screen is opened
- **THEN** the header shows the initial mode content (title row with actions)

#### Scenario: Enter search mode from initial mode
- **WHEN** the user presses the search action in the initial header mode
- **THEN** the header switches to search mode content (search field and cancel action)

### Requirement: Header shell height remains stable across modes
The channels header container MUST keep the same effective height in initial mode and search mode so that mode transitions do not shift content vertically.

#### Scenario: Transition initial to search
- **WHEN** the header changes from initial mode to search mode
- **THEN** the header container height remains unchanged

#### Scenario: Transition search to initial
- **WHEN** the header changes from search mode back to initial mode
- **THEN** the header container height remains unchanged

### Requirement: Search icon source is consistent with search input icon
The initial-mode search trigger icon SHALL use the same icon source as the search input left decoration icon (`Icon / search`, Figma component `9781:1442`).

#### Scenario: Initial mode icon rendering
- **WHEN** the initial header mode is rendered
- **THEN** the search action icon source matches the search input left icon source

#### Scenario: Search mode icon parity verification
- **WHEN** the search mode is rendered with the search input visible
- **THEN** the visible search icon style and source remain consistent with the initial-mode trigger icon

### Requirement: Search mode exit behavior is available through cancel action
In search mode, the header SHALL expose a cancel action that returns the header to initial mode.

#### Scenario: Cancel exits search mode
- **WHEN** the user presses cancel in search mode
- **THEN** the header returns to initial mode
