## Purpose

Define visual and interaction requirements for Auth and Register form consistency.

## Requirements

### Requirement: Auth input error spacing is vertically balanced
The Auth form SHALL render input validation error text with equal visual spacing above and below the error message.

#### Scenario: Error message spacing around auth input
- **WHEN** an Auth input enters an invalid state and an error message is shown
- **THEN** the top spacing above the error text SHALL match the bottom spacing below it

### Requirement: Auth input caption and value are left-aligned
The Auth form SHALL align each input caption and its entered value to the same left anchor without extra value-only horizontal offset.

#### Scenario: Caption and value alignment in auth input
- **WHEN** the Auth screen renders an input caption and a typed value
- **THEN** the caption text start and value text start SHALL be horizontally aligned

### Requirement: Auth password visibility icon uses increased size
The Auth password field SHALL render the visibility eye icon at a size 4px larger than its previous baseline while preserving existing toggle behavior. The icon area SHALL remain present while the password field is empty and while it has value to avoid input layout shifts during typing.

#### Scenario: Password visibility icon sizing
- **WHEN** the Auth password field is visible on screen
- **THEN** the eye icon SHALL be rendered at baseline plus 4px and remain usable for visibility toggling

### Requirement: Auth password field uses default secure input behavior
The Auth password input SHALL use the platform default `secureTextEntry` behavior without any custom per-character reveal timeout logic.

#### Scenario: Typing multiple password characters
- **WHEN** a user types the first and subsequent password characters on the Auth screen
- **THEN** characters SHALL follow default secure input masking behavior and SHALL NOT switch between visible and hidden states due to custom timers

#### Scenario: Typing does not trigger visual flicker from unrelated auth state updates
- **WHEN** a user types multiple password characters while the Auth screen is focused
- **THEN** the password input SHALL NOT visually flicker due to email-field state updates or password action area layout shifts

#### Scenario: Android secure input rendering remains stable while typing
- **WHEN** a user types password characters on Android with the Auth password field in hidden mode
- **THEN** the field SHALL avoid rapid per-character flicker caused by secure input font rendering differences

### Requirement: Register inline helper text has no forced newline
The Register screen SHALL render the inline helper text phrase `Укажите название` without an inserted newline between words and without wrapping between these two words under supported phone widths.

#### Scenario: Register helper text rendering
- **WHEN** the Register screen displays the helper text containing `Укажите название`
- **THEN** the text SHALL render as a single phrase without a `\n` break between `Укажите` and `название`
