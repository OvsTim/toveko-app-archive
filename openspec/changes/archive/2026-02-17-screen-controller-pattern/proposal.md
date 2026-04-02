# Proposal: Screen–Controller Pattern (Logic Separate from UI)

## Why

Screens currently mix UI and logic: local state, validation, network calls, and side effects live inside the screen component. This makes screens hard to test, reuse, and reason about. We want a clear separation: every screen has a dedicated controller (custom hook) that owns all state, network requests, and business logic; the screen only renders UI and calls controller functions.

## What Changes

- Introduce a **screen–controller pattern** as the standard for all screens: each screen has a paired controller hook (e.g. `AuthScreen` → `useAuthController`).
- **Controllers** (custom hooks) own: local UI state, form state, validation, loading/error state, and all network/API calls. They expose values and functions; they do not render anything.
- **Screens** (presentational components) only: call the controller hook, pass controller values to UI, and call controller functions in response to user actions (e.g. `onPress={controller.submit}`). No `useState`, no `fetch`/API calls, no validation logic in the screen file.
- **Refactor existing screens** to follow this pattern (starting with `AuthScreen` and `useAuthController` as the reference implementation).
- **Document the pattern** in project rules (e.g. AGENTS.md or .cursor/rules) so all future screens follow it by default.

**Non-goals for this change:** Changing global state (e.g. MobX store) architecture; introducing a generic “controller” base class or framework; applying the pattern to non-screen components (e.g. shared components) unless we explicitly decide to later.

## Capabilities

### New Capabilities

- **screen-controller-pattern**: A consistent pattern where every screen has a `use<ScreenName>Controller` hook that holds all state, validation, and side effects (including network requests). Screens are thin: they use the controller and only handle layout, styling, and wiring UI to controller values and functions. The pattern is documented as a global rule for future screen development.

### Modified Capabilities

- **AuthScreen**: Refactored to use `useAuthController`; all form state, validation, and “login” logic move into the controller; the screen only renders and calls controller API.

## Impact

- **Code:** New `use*Controller` hooks next to (or under) each screen (e.g. `src/screens/Auth/useAuthController.ts`). Screen files become presentational only. Project rules updated to require this pattern for new screens.
- **Testing:** Controller logic can be unit-tested without rendering; screens can be tested with a mock controller.
- **Consistency:** All future screens are expected to follow the same pattern from the start.
