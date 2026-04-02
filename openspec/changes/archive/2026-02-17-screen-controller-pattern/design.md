# Design: Screen–Controller Pattern

## Context

Screens (e.g. `AuthScreen`) currently hold `useState` for form fields, validation state, errors, loading, and contain validation and “submit” logic (including fake or real API calls) in the same file as the JSX. We want a strict separation: logic in a controller hook, UI in the screen. The project uses React Native, TypeScript, and a feature-based layout under `src/screens/<Feature>/` with absolute imports.

## Goals / Non-Goals

**Goals:**

- Every screen has a single controller hook that owns all state and side effects for that screen.
- Screens are presentational: they only consume the controller and render; no business logic or network calls in the screen file.
- Pattern is documented and enforced as a global rule for all future screens.
- AuthScreen is refactored first as the reference implementation.

**Non-Goals:**

- Changing how global stores (e.g. MobX auth store) work; controllers may call store actions.
- Applying the pattern to non-screen components in this change.
- A framework or base class for controllers; a simple custom hook per screen is enough.

## Decisions

### 1. Naming and location of the controller

- **Naming:** Controller hook is named `use<ScreenName>Controller`, e.g. `useAuthController` for `AuthScreen`, `useProfileController` for `ProfileScreen`.
- **Location:** Place the hook in the same feature folder as the screen, in a dedicated file: `src/screens/<Feature>/use<ScreenName>Controller.ts` (e.g. `src/screens/Auth/useAuthController.ts`). Export it from the same folder or from a barrel if one exists.
- **Rationale:** Colocating controller with the screen keeps the feature self-contained and makes the pairing obvious. The `use*Controller` naming makes the role clear and consistent across the app.

### 2. What belongs in the controller

The controller hook SHALL own and expose:

- **State:** All local state needed for the screen: form values, validation/error state, loading, error messages, and any other UI state (e.g. modal open/closed). State is not duplicated in the screen.
- **Validation:** All validation logic (e.g. “email required”, “password required”). Validation may run on change, on blur, or on submit; the controller exposes functions that perform validation and update its state.
- **Side effects:** All network requests, API calls, and calls to global stores (e.g. `authStore.setAuthenticated`) or navigation. The screen never calls `fetch`, services, or store actions directly; it calls controller functions (e.g. `submit()`, `loadData()`).
- **Handlers:** The controller exposes stable callback functions (e.g. `setEmail`, `setPassword`, `submit`, `clearError`) that the screen wires to UI. Handlers update controller state or trigger side effects; they are implemented with `useCallback` where appropriate to avoid unnecessary re-renders.

The controller SHALL NOT:

- Render any UI or return JSX.
- Depend on React Native or component-specific props except what is passed as hook arguments (e.g. navigation) if needed.

### 3. What belongs in the screen

The screen component SHALL:

- Call exactly one controller hook at the top (e.g. `const controller = useAuthController()`).
- Use only controller-derived values and controller functions for behavior (e.g. `controller.email`, `controller.loading`, `controller.submit`).
- Be responsible only for: layout, styling, composition of UI components, and wiring (e.g. `value={controller.email}`, `onChangeText={controller.setEmail}`, `onPress={controller.submit}`).

The screen SHALL NOT:

- Use `useState`, `useReducer`, or other state hooks for screen-specific logic (state lives in the controller).
- Perform validation, API calls, or direct calls to global stores or services; it only calls controller methods.
- Contain non-trivial business logic (e.g. “if email empty then show error”); that logic lives in the controller.

Exceptions: Screen may use purely presentational state if we ever agree it’s acceptable (e.g. local animation state that has no business meaning); such cases should be rare and documented. Default is: when in doubt, put it in the controller.

### 4. Controller API shape

- The controller hook returns a single object (e.g. `controller`) with:
  - **Values:** All state the UI needs (e.g. `email`, `password`, `emailError`, `passwordError`, `loading`, `emailState`, `passwordState`).
  - **Functions:** All actions the UI can trigger (e.g. `setEmail`, `setPassword`, `submit`). Names should be imperative and clear.
- Prefer a flat, readable API; avoid nesting unless the screen is very large and grouping helps. Type the return value (e.g. `AuthController` interface) for clarity and reuse in tests.

### 5. Dependencies and services

- Controllers may use services (e.g. API modules), global stores (e.g. `authStore`), and navigation (e.g. passed in or from a hook). They remain the single place that ties “this screen’s actions” to “underlying services and stores.”
- For testability, prefer passing dependencies into the controller (e.g. `useAuthController({ authStore })`) or using a small, mockable service layer rather than importing singletons directly inside the hook body if we want to mock in tests. This can be refined later; minimum is that all such calls live in the controller, not in the screen.

### 6. Global rule for future screens

- Add a **Screen–Controller pattern** rule to project documentation (AGENTS.md or .cursor/rules): “Every screen MUST have a dedicated `use<ScreenName>Controller` hook that holds all state, validation, and side effects; the screen only consumes the controller and renders. No logic mixed with UI in screen files.”
- New screens are expected to be created with a controller from the start; code review can enforce this.

### 7. Refactor order and scope

- **First refactor:** AuthScreen. Extract all current state, validation, and “login” logic into `useAuthController`; AuthScreen becomes a thin presentational component. This serves as the reference for other screens.
- **Later:** Other screens can be migrated to the same pattern in follow-up changes; this design and the global rule apply to all of them.

## Risks / Trade-offs

- **Boilerplate:** Each screen gains an extra file and hook. Mitigation: the rule is simple and the payoff (testability, clarity, single place for logic) is high.
- **Over-extraction:** Very simple screens might have a “trivial” controller. Mitigation: still use the pattern for consistency; the controller can be minimal (e.g. one or two state values and one submit handler).

## Migration Plan (AuthScreen)

1. Add `src/screens/Auth/useAuthController.ts`: move all `useState`, validation logic, and the fake login (setTimeout + authStore) into the hook; expose `email`, `password`, `emailError`, `passwordError`, `emailState`, `passwordState`, `loading`, `setEmail`, `setPassword`, `submit` (or equivalent names).
2. Refactor `AuthScreen.tsx`: remove all state and logic; call `useAuthController()`, then use only `controller.*` for values and handlers. Keep styles and layout as-is.
3. Verify behavior unchanged (form validation, loading, login success).
4. Update project rules (AGENTS.md / .cursor/rules) with the Screen–Controller pattern and the requirement that future screens follow it.
5. Optionally add a short comment or README in `src/screens/` pointing to this pattern.

## Open Questions

- None for this change. Whether to add dependency injection (e.g. pass `authStore` into `useAuthController`) for tests can be decided when we add controller unit tests.
