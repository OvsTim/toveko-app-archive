# Spec: Auth Screen Layout — Centering and Fixed Input-to-Button Margin

## ADDED Requirements

### Requirement: Auth screen content is centered horizontally

The Auth screen form block (title "Авторизация", login input, password input, and buttons) SHALL be centered horizontally on the screen. On viewports wider than the form’s max width, the form SHALL be centered with that max width; on narrower viewports it SHALL use full width with horizontal padding (e.g. 16px) as per design.

#### Scenario: Centering on wide viewport

- **GIVEN** the device or window is wide enough that the form could be narrower than the screen
- **WHEN** the Auth screen is displayed
- **THEN** the form block SHALL be centered horizontally and SHALL have a maximum width (e.g. 400px) so it does not stretch across the full width

#### Scenario: Full width on narrow viewport

- **GIVEN** the device or window is narrow
- **WHEN** the Auth screen is displayed
- **THEN** the form block SHALL use the full available width minus horizontal padding (no unnecessary horizontal centering that would shrink the form)

### Requirement: 26px margin between password input and login button

The vertical distance from the bottom of the password input field (the input control’s bottom edge) to the top of the "Войти" (Login) button SHALL be exactly 26px. This SHALL hold whether or not a password or login error message is visible.

#### Scenario: No error visible

- **GIVEN** the Auth screen is shown and there is no validation or API error
- **WHEN** the layout is measured
- **THEN** the gap between the bottom of the password input and the top of the "Войти" button SHALL be 26px

#### Scenario: Error visible

- **GIVEN** the Auth screen is shown and a password or login error message is displayed
- **WHEN** the layout is measured
- **THEN** the gap between the bottom of the password input and the top of the "Войти" button SHALL still be 26px (the button SHALL NOT move down when the error appears)

### Requirement: Password eye icon visibility

The password Input's eye toggle (show/hide password) SHALL be visible only when the password field value is non-empty. When the password value becomes empty, the eye toggle SHALL be hidden.

#### Scenario: Icon hidden on empty password

- **GIVEN** the Auth screen is shown with an empty password field
- **THEN** the eye toggle is hidden

#### Scenario: Icon visible after entering password

- **GIVEN** the password field has a non-empty value
- **THEN** the eye toggle is visible

#### Scenario: Icon hidden again after clearing

- **GIVEN** the password field has a non-empty value and the eye toggle is visible
- **WHEN** the password value is cleared back to empty
- **THEN** the eye toggle becomes hidden

### Requirement: Input component supports out-of-flow error (optional)

The Input component SHALL support an optional prop that allows the error message to be rendered in a way that does not affect layout (e.g. absolutely positioned below the input). When this option is used, the error SHALL be visible to the user but SHALL NOT increase the height of the Input’s container or push subsequent content down.

#### Scenario: Error in flow (default)

- **GIVEN** Input is used with `errorMessage` set and without an out-of-flow error option (or with the default)
- **WHEN** the error is shown
- **THEN** the error message SHALL be rendered in the normal document flow below the input and SHALL push content below the Input down

#### Scenario: Error out of flow

- **GIVEN** Input is used with the out-of-flow error option enabled (e.g. `errorPosition='absolute'`)
- **WHEN** the error is shown
- **THEN** the error message SHALL be visible below the input but SHALL NOT increase the layout height of the Input container; subsequent siblings SHALL remain in the same position as when the error is hidden

### Requirement: Auth screen uses fixed spacing and out-of-flow password error

The Auth screen SHALL apply a 26px top margin to the buttons container (below the password field). The password field’s error SHALL be displayed using the Input’s out-of-flow error option so that the 26px gap does not change when the error appears.

#### Scenario: Auth layout

- **GIVEN** AuthScreen is rendered
- **THEN** the password Input SHALL be configured so that its error (if any) is shown without affecting layout (e.g. `errorPosition='absolute'`)
- **AND** the buttons container SHALL have a 26px top margin (e.g. `marginTop: spacing['6x'] + 2`) so that the distance from the password input bottom to the first button top is 26px
