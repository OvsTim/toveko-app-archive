# Spec: Auth error under password only

## ADDED Requirements

### Requirement: Login API error shown only under password field
When the login API returns an error (e.g. invalid credentials), the auth screen SHALL display the error message and error state only on the password field. The email/login field SHALL NOT show an error state or error message for that API failure.

#### Scenario: API error sets only password error
- **WHEN** the user submits the login form and the login API responds with an error
- **THEN** the password field SHALL show the error message (e.g. "Неверный логин или пароль") and SHALL be in error state; the email/login field SHALL NOT show an error message and SHALL NOT be in error state

#### Scenario: Validation errors may still apply per field
- **WHEN** the user submits with empty email or empty password (client-side validation)
- **THEN** the system MAY show validation errors on the respective empty field(s) as before; this requirement applies specifically to API (server) login failure
