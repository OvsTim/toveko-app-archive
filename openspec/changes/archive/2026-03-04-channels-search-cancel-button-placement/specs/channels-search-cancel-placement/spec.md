# Spec: Channels Search Cancel Button Placement

Purpose: Fix cancel button position in Channels header search mode so it sits to the right of the search input with a gap; styles and layout only, animation preserved.

## Requirements

### Requirement: Cancel button to the right of search input

In Channels header search mode, the cancel button ("Отмена") SHALL be placed to the right of the search text input, with a visible gap between the input and the button. It SHALL NOT overlap the text input or sit on top of it.

#### Scenario: Search mode layout

- **WHEN** the user is in search mode (search field focused or has text)
- **THEN** the cancel button SHALL be visible to the right of the search input with a consistent gap (e.g. 10px) between the end of the input and the button

#### Scenario: Animation unchanged

- **WHEN** entering or leaving search mode
- **THEN** the existing animation (search input width, cancel opacity and translateX, title row collapse) SHALL remain in place; only layout/styles SHALL be adjusted so the cancel appears in the correct position

### Requirement: Styles and layout only

Changes SHALL be limited to styles (e.g. `ChannelsHeader.styles.ts`) and, if needed, minimal layout props (e.g. row width) in `ChannelsHeader.tsx`. Logic, state, effects, and animation parameters SHALL NOT be changed.

#### Scenario: No logic changes

- **WHEN** the implementation is reviewed
- **THEN** there SHALL be no changes to focus/blur handlers, cancel callback, animation timings, or controller/screen logic
