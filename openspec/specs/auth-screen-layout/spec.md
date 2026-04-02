# auth-screen-layout Specification

## Purpose
TBD - created by archiving change auth-screen-layout-centering-and-margins. Update Purpose after archive.
## Requirements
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

### Requirement: Auth screen uses defined vertical spacing tokens

The Auth screen SHALL use theme spacing tokens for all vertical gaps. Margins SHALL be: top safe area (from `useSafeAreaInsets().top`); title to first input `spacing['10x']` (40px); between the two inputs `spacing['2x']` (8px); last input to button group `spacing['6x'] + 2px` (26px); between the two buttons `spacing['0.5x']` (2px). Horizontal padding SHALL be `spacing['4x']` (16px). Bottom scroll padding SHALL use at least `spacing.xl` (32px) plus safe area bottom when applicable.

#### Scenario: Vertical margins match theme

- **WHEN** the Auth screen is rendered with keyboard closed
- **THEN** the gap between the title and the first input is 40px, between the two inputs is 8px, between the password field and the button group is 26px, and between the two buttons is 2px

#### Scenario: Horizontal padding matches theme

- **WHEN** the Auth screen is rendered
- **THEN** the content has 16px horizontal padding from the screen edges (or safe area)

### Requirement: Auth screen content is vertically centered when keyboard is closed

The Auth screen SHALL show the main content block (title, inputs, buttons) vertically centered within the visible viewport. The visible viewport SHALL be the screen height minus top and bottom safe area insets. When the keyboard is hidden, the scroll content SHALL be laid out so that the content block appears centered (e.g. ScrollView `contentContainerStyle` with `flexGrow: 1` and `justifyContent: 'center'`, and minimum height derived from window height and safe insets so centering works).

#### Scenario: Content centered without keyboard

- **WHEN** the user opens the Auth screen and the keyboard is not visible
- **THEN** the login form (title, inputs, buttons) appears vertically centered in the safe area

#### Scenario: Centering preserved with small viewport

- **WHEN** the visible height is limited (e.g. split screen or small device) and the keyboard is closed
- **THEN** the content remains centered when it fits; when it does not fit, it scrolls and does not clip

### Requirement: Auth screen respects safe area

The Auth screen SHALL use `useSafeAreaInsets()` for top and bottom insets. Scroll content top padding SHALL include the top safe area inset. Scroll content bottom padding SHALL include the bottom safe area inset plus at least `spacing.xl`. The screen SHALL NOT use `KeyboardAvoidingView`; when the keyboard is open the user MAY scroll to see the focused field. When the keyboard is closed, content SHALL be vertically centered as specified above.

#### Scenario: Safe area applied

- **WHEN** the Auth screen is shown on a device with a notch or home indicator
- **THEN** content does not overlap the safe regions (top and bottom insets applied to scroll content padding)

