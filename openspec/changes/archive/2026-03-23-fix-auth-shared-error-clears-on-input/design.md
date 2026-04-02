## Context

Tester feedback identified a UX issue on the auth screen: after a failed login attempt with a shared credentials error ("Invalid login or password"), editing only one field does not clear the visual error state on the other field. This makes users think both inputs still require correction and delays recovery.

The app follows the screen-controller pattern, so input state and validation transitions should remain in `useAuthController` while `AuthScreen` stays presentational.

## Goals / Non-Goals

**Goals:**
- Clear shared credentials error state as soon as typing begins in either login or password input.
- Remove red error borders from both inputs once the shared error is cleared.
- Keep sign-in button enabled whenever both fields contain non-empty values, including after a failed attempt and subsequent typing.
- Preserve existing API call behavior and server-side credential validation.

**Non-Goals:**
- Introduce per-field server validation for login and password.
- Change auth API responses, error payloads, or localization strategy.
- Redesign auth screen layout.

## Decisions

1. **Model shared credentials error as one controller-level flag**
   - **Decision:** Keep one shared error state for invalid credentials rather than persisting independent field error flags after submit.
   - **Rationale:** The backend error is cross-field; mirroring that in state avoids false precision and simplifies reset behavior.
   - **Alternative considered:** Keep per-field error booleans and clear selectively. Rejected because it causes inconsistent visuals for a shared backend error.

2. **Clear shared error on first edit in either input**
   - **Decision:** In login/password `onChange` handlers, clear shared error immediately before updating field value.
   - **Rationale:** Matches expected user mental model: typing means "I am correcting credentials now."
   - **Alternative considered:** Clear only after both fields change. Rejected as unnecessarily strict and inconsistent with tester expectation.

3. **Derive button enablement from current input values**
   - **Decision:** Keep button enabled state derived from `trim(login).length > 0 && password.length > 0` independently of shared error presence.
   - **Rationale:** A prior failed attempt should not disable correction flow when required inputs are present.
   - **Alternative considered:** Keep disabled while error exists. Rejected because error now clears on input and this would briefly conflict with desired UX.

## Risks / Trade-offs

- [Transient state mismatch during rapid typing] -> Mitigation: clear error and update value within the same controller event handler path.
- [Regression in existing auth tests that assert persistent error styles] -> Mitigation: update tests to assert immediate reset on input change.
- [Inconsistent trimming rules between login and password fields] -> Mitigation: preserve current submit normalization and only use trim for button enablement where already used.

## Migration Plan

1. Update auth controller input handlers to clear shared credentials error on any edit.
2. Ensure auth screen field styling consumes the shared error state (not stale field-level flags).
3. Add or update tests for:
   - failed sign-in shows shared error,
   - typing in login clears error for both fields,
   - typing in password clears error for both fields,
   - button is enabled when both fields are non-empty.
4. Verify behavior in iOS and Android simulator manually.

Rollback: revert controller error-reset logic and associated tests if unexpected auth regressions appear.

## Open Questions

- Should clearing input to empty after error reset show validation immediately or only on next submit?
- Do we need an analytics event for "credentials error corrected" in this iteration?
