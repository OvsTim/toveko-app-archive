## Why

The auth screen shows one shared error ("Invalid login or password") for both inputs, but users often correct only one field at a time. Right now, the UI keeps both fields in an error state after typing starts, which blocks recovery and creates confusion.

## What Changes

- Update auth screen validation flow so a shared credential error is cleared immediately when the user starts typing in either login or password field.
- Recompute the sign-in button state after each input change and make it enabled when both fields are non-empty.
- Keep the error message shared for credentials, but stop persisting field-level red borders once user input resumes.
- Add tests for shared error reset behavior and button enablement transitions.

## Capabilities

### New Capabilities

- `auth-shared-credentials-error-reset`: Auth screen clears a shared credentials error on first input change in either field and restores normal input state.

### Modified Capabilities

- None.

## Impact

- Affected code: auth screen UI, auth controller hook, and auth screen tests under `src/screens/Auth/`.
- Behavioral impact: users can correct one field without being forced to re-edit both fields after a shared credentials failure.
- No API, backend contract, or dependency changes.
