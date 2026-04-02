# Spec: Screen–Controller Pattern

## ADDED Requirements

### Requirement: Every screen has a dedicated controller hook

Each screen SHALL have a single controller hook named `use<ScreenName>Controller` (e.g. `useAuthController` for `AuthScreen`). The controller hook SHALL own all state, validation logic, and side effects (including network requests and calls to global stores) for that screen. The controller SHALL be implemented in a file colocated with the screen: `src/screens/<Feature>/use<ScreenName>Controller.ts`.

#### Scenario: Controller exists for each screen

- **WHEN** a screen component exists (e.g. `AuthScreen`)
- **THEN** a corresponding controller hook SHALL exist (e.g. `useAuthController`) in the same feature folder

#### Scenario: Controller does not render UI

- **WHEN** the controller hook is implemented
- **THEN** it SHALL NOT return JSX or render any UI; it SHALL only return an object of values and functions

### Requirement: Controller owns all screen state and logic

The controller hook SHALL hold all local state needed by the screen (form values, validation/error state, loading, error messages). It SHALL contain all validation logic and SHALL perform all side effects (API calls, store updates, navigation) triggered by that screen. The screen SHALL NOT duplicate this state or logic.

#### Scenario: Form and validation state in controller

- **WHEN** the screen displays form fields (e.g. email, password) and validation errors
- **THEN** the controller SHALL expose the current values and error state, and SHALL expose functions to update values and run validation; the screen SHALL only read these from the controller and call the controller’s functions

#### Scenario: Network and store calls in controller

- **WHEN** a user action on the screen requires an API call or update to a global store (e.g. login)
- **THEN** the controller SHALL perform that call or update; the screen SHALL only call a controller function (e.g. `submit`) and SHALL NOT call fetch, services, or store actions directly

#### Scenario: Loading and error state in controller

- **WHEN** the screen shows loading or error feedback (e.g. loading spinner, error message)
- **THEN** the controller SHALL own the loading and error state and SHALL update it as a result of side effects; the screen SHALL only read and display these values from the controller

### Requirement: Screen is presentational only

The screen component SHALL call exactly one controller hook and SHALL use only the values and functions returned by that hook for behavior. The screen SHALL be responsible only for layout, styling, and wiring UI to controller values and functions. The screen SHALL NOT use `useState`, `useReducer`, or other state hooks for screen-specific logic, and SHALL NOT contain validation, API calls, or direct store/service calls.

#### Scenario: Screen uses only controller API

- **WHEN** the screen renders
- **THEN** it SHALL call the controller hook once and SHALL use only the returned object for all dynamic values and event handlers (e.g. `value={controller.email}`, `onPress={controller.submit}`)

#### Scenario: No logic in screen file

- **WHEN** the screen file is inspected
- **THEN** it SHALL NOT contain validation logic, network requests, or direct calls to global stores or services; such logic SHALL live in the controller

### Requirement: Pattern documented as global rule

The Screen–Controller pattern SHALL be documented as a mandatory rule for all screens. New screens SHALL be created with a controller from the start; the rule SHALL be visible in project documentation (e.g. AGENTS.md or .cursor/rules) so that future development and code review can enforce it.

#### Scenario: Rule is documented

- **WHEN** a developer or reviewer checks project rules for screen implementation
- **THEN** the rule SHALL state that every screen MUST have a `use<ScreenName>Controller` hook and that logic MUST NOT be mixed with UI in the screen file

### Requirement: AuthScreen refactored as reference

AuthScreen SHALL be refactored to follow the Screen–Controller pattern. All existing state (email, password, validation state, errors, loading), validation logic, and login behavior (e.g. setTimeout and authStore update) SHALL move into `useAuthController`. AuthScreen SHALL become a thin presentational component that only uses the controller.

#### Scenario: AuthScreen uses useAuthController

- **WHEN** AuthScreen is rendered
- **THEN** it SHALL call `useAuthController()` and SHALL use only the returned values and functions for form data, errors, loading, and submit action

#### Scenario: AuthScreen has no local state or logic

- **WHEN** AuthScreen.tsx is inspected
- **THEN** it SHALL NOT contain `useState` for email, password, errors, or loading; it SHALL NOT contain validation or login logic; that SHALL live in useAuthController
