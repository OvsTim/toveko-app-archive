## 1. Auth Controller State Behavior

- [ ] 1.1 Update `useAuthController` to store invalid-credentials feedback as a shared error state used by both inputs.
- [ ] 1.2 Clear the shared credentials error in both login and password change handlers on first edit after an error.
- [ ] 1.3 Keep sign-in button enablement derived from current field completeness (`login` and `password` non-empty).

## 2. Auth Screen Rendering and Wiring

- [ ] 2.1 Ensure `AuthScreen` consumes shared error state for both input error visuals (no stale field-level persistence).
- [ ] 2.2 Confirm shared error message visibility and field border state reset immediately after typing starts in either input.
- [ ] 2.3 Verify submit handler wiring remains unchanged for request dispatch and response handling.

## 3. Tests and Validation

- [ ] 3.1 Add/update auth controller or screen tests for shared error reset on login input edits.
- [ ] 3.2 Add/update auth controller or screen tests for shared error reset on password input edits.
- [ ] 3.3 Add/update tests for sign-in button enabled/disabled transitions based on non-empty inputs after a failed attempt.
- [ ] 3.4 Run lint and targeted auth tests, then perform manual verification on iOS and Android for the correction flow.
