# Proposal: Auth Screen Layout — Centering and Fixed Input-to-Button Margin

## Why

The Auth screen content is not centered on the device, and the spacing between the password field and the login button changes when an error appears (currently 24px is between the error message and the button). We want the form block centered and a fixed 26px margin between the password input and the login button that does not change when the error is shown.

## What Changes

- **Centering:** The main content block (title, inputs, buttons) SHALL be centered horizontally on the screen. On narrow viewports it uses full width (with horizontal padding); on wider viewports it is centered with a sensible max width.
- **Fixed 26px margin:** The vertical gap between the bottom of the password input and the top of the "Войти" button SHALL be exactly 26px. This gap SHALL NOT change when a validation/API error message appears; the error SHALL be displayed without shifting the button (e.g. error in a non-flow position or within the reserved gap).

## Capabilities

### Modified Capabilities

- **AuthScreen layout:** Content centered; password-to-button spacing fixed at 26px; error message does not affect that spacing.
- **Input component (optional):** Support for rendering the error message in a way that does not affect layout (e.g. `errorPosition: 'absolute'`) so screens can keep fixed spacing below the input.

## Impact

- **Code:** `AuthScreen.styles.ts` and possibly `AuthScreen.tsx` for centering and margin; `Input` component may gain an optional prop for out-of-flow error display; theme spacing already defines 24px (`spacing['6x']`) (plus 2px to reach 26px).
- **UX:** Consistent centering and no layout jump when the password error appears.
