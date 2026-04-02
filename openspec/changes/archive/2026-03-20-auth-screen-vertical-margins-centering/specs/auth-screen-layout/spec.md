# Auth screen layout

Spec for vertical margins, safe-area handling, and vertical centering of the Auth (login) screen.

## ADDED Requirements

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
