# Spec: Auth post-login navigation

## ADDED Requirements

### Requirement: Navigate to Channels after successful login

The app SHALL navigate the user to the Channels list screen whenever a login request completes successfully. Navigation SHALL be performed by an explicit root reset to the Channels route (e.g. a dedicated reset helper), so the user is never left on the Auth screen with valid auth state.

#### Scenario: Login after logout shows Channels

- **WHEN** the user has logged out and then submits valid credentials on the Auth screen and the login request succeeds
- **THEN** the app navigates to the Channels list and the user sees the channels screen

#### Scenario: First-time login shows Channels

- **WHEN** the user submits valid credentials on the Auth screen for the first time and the login request succeeds
- **THEN** the app navigates to the Channels list and the user sees the channels screen
