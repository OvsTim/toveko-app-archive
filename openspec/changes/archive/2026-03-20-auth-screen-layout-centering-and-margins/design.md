# Design: Auth Screen Layout — Centering and Fixed Input-to-Button Margin

## Context

Auth screen uses a ScrollView with content that should be centered. Figma specifies 26px between password field and login button; currently the password block reserves space for an error, and the gap is applied between the error slot and the button, so when no error is shown the effective gap is larger, and the user requested that the 26px be between input and button and not change when the error appears. The project uses `src/screens/Auth/`, `src/components/Input/`, and theme spacing from `src/types/theme.ts`.

## Goals / Non-Goals

**Goals:**

- Form block (title, inputs, buttons) is visually centered horizontally.
- Exactly 26px from the bottom of the password input to the top of the "Войти" button.
- When a password/API error is shown, the button does not move; the error is shown without increasing that gap.

**Non-Goals:**

- Changing validation or API behavior; only layout and error display position.
- Applying the same fixed-margin pattern to other screens in this change.

## Decisions

### 1. Centering

- **ScrollView content:** Use `contentContainerStyle` with `flexGrow: 1`, `justifyContent: 'center'` for vertical centering when content is shorter than the screen. Use `alignItems: 'stretch'` so the inner container can use full width, then center the container with `alignSelf: 'center'` and `width: '100%'`, `maxWidth: 400` (or similar) so on large screens the form is centered and has a max width; on small screens it remains full width with existing horizontal padding.
- **Rationale:** `alignItems: 'center'` without a width on the container can make the container shrink to content; using stretch + alignSelf + maxWidth keeps full width on small devices and centers a constrained block on larger ones.

### 2. Fixed 26px between password input and login button

- **Target:** The vertical distance from the bottom edge of the password Input (the input box, not any error text) to the top edge of the "Войти" button SHALL be 26px in all states (with or without error).
- **Implementation:** Do not reserve extra height for the error below the password field in the layout. Apply a single 26px margin (e.g. `marginTop: spacing['6x'] + 2` on the buttons container). When the password field shows an error, the error message SHALL not occupy layout space below the input (so it does not push the button down). Options:
  - **A. Input supports out-of-flow error:** Add an optional prop to `Input`, e.g. `errorPosition?: 'flow' | 'absolute'`. When `'absolute'`, the error is rendered in an absolutely positioned wrapper so it does not affect layout; the error appears visually below the input but overlaps the 26px gap or the space below. Auth screen uses `errorPosition='absolute'` for the password Input only.
  - **B. Auth screen only:** Render the password error in a separate absolutely positioned View on the Auth screen, and pass no `errorMessage` to the password Input (or a prop to hide error in flow). This avoids changing the shared Input but duplicates error styling.
- **Choice:** Option A (Input supports `errorPosition: 'absolute'`) so the pattern is reusable and error styling stays in one place. The absolute error is positioned so it appears directly under the input and may sit within or overlap the 26px gap; the button stays fixed 26px below the input.

### 3. Password eye icon visibility

- **Target:** The password eye toggle SHALL be visible only when the password field has a non-empty value.
- **Implementation:** When the password value becomes empty, hide the toggle and reset the internal `passwordVisible` state so the next non-empty input starts masked again.

### 4. Password block height

- Remove the `minHeight` that reserves space for the error slot (previously `inputHeight + errorSlotHeight + spacing['6x']`). The password block is just the Input. The 26px gap is provided by the buttons' `marginTop: spacing['6x'] + 2`.

### 5. Input absolute error layout

- When `errorPosition === 'absolute'`, wrap the error text in a View with `position: 'absolute'`, `left: 0`, `right: 0`, `top: '100%'` (or equivalent so it sits just below the input wrapper). The parent Input container should not get extra bottom margin for the error in this mode. The error may overlap content below; the Auth screen relies on the 26px gap to give room for one line of error text.

## Risks / Trade-offs

- **Absolute error overlap:** On very small screens or large font sizes, the absolute error might overlap the button. Mitigation: keep error to one line and use caption/small font; 26px is enough for one line in most cases.
- **Input API:** Adding `errorPosition` is a small, backward-compatible addition; default remains `'flow'` for all existing usages.
