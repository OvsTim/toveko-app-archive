## Purpose

Define auth-screen behavior for shared invalid-credentials errors so users can recover by editing either input without stale error styling on the other field.

## Requirements

### Requirement: Shared credentials error resets on either input edit
The system SHALL treat invalid credentials as a shared auth error and clear that shared error as soon as the user edits either the login field or the password field after a failed sign-in attempt.

When the shared credentials error is cleared, the system SHALL remove shared-error styling (red borders and any displayed shared error text) from BOTH inputs, even if the user edits only one of the fields.

#### Scenario: User edits login after invalid credentials error
- **WHEN** a failed sign-in attempt has produced the shared error "Invalid login or password" and the user types in the login field
- **THEN** the shared credentials error is cleared immediately
- **AND** both login and password inputs are rendered without shared-error styling

#### Scenario: User edits password after invalid credentials error
- **WHEN** a failed sign-in attempt has produced the shared error "Invalid login or password" and the user types in the password field
- **THEN** the shared credentials error is cleared immediately
- **AND** both login and password inputs are rendered without shared-error styling

### Requirement: Sign-in button re-enables from current input completeness
The system SHALL compute sign-in button enabled state from current input completeness and SHALL enable the button when both login and password fields are non-empty, including after a shared credentials error.

#### Scenario: Both inputs are non-empty after correction starts
- **WHEN** a shared credentials error was shown and the user resumes typing so that login and password are both non-empty
- **THEN** the sign-in button is enabled

#### Scenario: User edits only one field, other field already non-empty
- **WHEN** a shared credentials error was shown, the user starts typing only in the login field, and the password field is already non-empty
- **THEN** the sign-in button becomes enabled

#### Scenario: One input is empty
- **WHEN** either login or password input is empty
- **THEN** the sign-in button remains disabled
