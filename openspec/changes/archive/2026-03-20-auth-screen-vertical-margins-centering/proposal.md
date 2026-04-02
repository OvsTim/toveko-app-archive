# Auth screen vertical margins and centering

## Why

The Auth screen (login) needs consistent vertical spacing and content centered in the viewport so layout matches design and behaves correctly across devices and safe areas. Margins are currently partly hardcoded (e.g. top padding) and centering relies on ScrollView + flexGrow; we need a single source of truth and verification that content is visually centered when the keyboard is closed.

## What Changes

- **Auth screen (login):** Define and apply explicit vertical margins (top safe area, title→first input, between inputs, last input→buttons, between buttons, bottom). Ensure the main content block is vertically centered in the visible area (safe area inset–aware) when the keyboard is hidden; keep keyboard-avoiding behavior.
- **Verification:** Document the exact spacing values (theme tokens) and layout rules so implementation and future changes can be checked against the spec.
- **Register screen (auth flow):** Optionally align vertical margin approach (top/bottom) with the Auth screen for consistency; centering is secondary there (content is top-aligned with button at bottom).

## Capabilities

### New Capabilities

- `auth-screen-layout`: Vertical margins, safe-area handling, and vertical centering for the Auth (login) screen and related auth flow screens (e.g. Register). Spec defines required spacing tokens and layout behavior (centered content, keyboard avoid).

### Modified Capabilities

- (none)

## Impact

- **Code:** `src/screens/Auth/AuthScreen.tsx`, `src/screens/Auth/AuthScreen.styles.ts`; possibly `src/screens/Register/RegisterScreen.tsx` and `RegisterScreen.styles.ts` for margin consistency.
- **Design reference:** Existing Figma comment in Auth styles (margin title–first input 40px, between inputs 8px, password→button 24px, between buttons 2px, horizontal 16px). Theme: `spacing` in `src/types/theme.ts`.
- **No API or dependency changes.**
