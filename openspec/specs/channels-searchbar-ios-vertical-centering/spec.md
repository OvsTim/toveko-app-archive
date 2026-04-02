## Purpose

TBD

## Requirements

### Requirement: iOS Channels search bar text vertically centered

On iOS, the Channels screen search bar placeholder text (when the input is empty) and entered value text (when focused/typing) SHALL render vertically centered within the control so that the text baseline/visual center aligns with the search icon.

This applies to both the placeholder-only (collapsed row) state and the `TextInput` (expanded/focused row) state.

#### Scenario: Placeholder-only state is centered
- **WHEN** the user opens the Channels screen and the search control is in the collapsed/placeholder-only state (no focus and empty query)
- **THEN** the placeholder text “Поиск по названию” is vertically centered relative to the search icon (no visible extra inner top padding)

#### Scenario: Entered text state is centered
- **WHEN** the user focuses the search input and types a non-empty value
- **THEN** the entered text renders vertically centered relative to the search icon (no visible extra inner top padding)

#### Scenario: Focused placeholder (empty query) is centered
- **WHEN** the user focuses the search input while the query remains empty
- **THEN** the placeholder text renders vertically centered relative to the search icon
