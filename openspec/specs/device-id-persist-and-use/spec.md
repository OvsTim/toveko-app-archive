# Spec: Persist deviceID and use on refresh, delete, logout

## Purpose

Persist the deviceID returned when sending the push token to the backend; use it for device update on token refresh and device delete on logout.

## Requirements

### Requirement: Persist deviceID from API response

When the app receives a response that contains `deviceID` (e.g. from POST /device/save or the endpoint used when sending the token), the system SHALL persist that deviceID in the auth store so it survives process restarts. The system SHALL clear the stored deviceID on logout.

#### Scenario: Store deviceID after device save

- **WHEN** a call to device save (or the token-send endpoint) returns a body with deviceID
- **THEN** the system SHALL save that deviceID in the auth store (persisted)

#### Scenario: Clear deviceID on logout

- **WHEN** the user logs out
- **THEN** the system SHALL clear the stored deviceID (and SHALL call DELETE /device/:deviceID with that id before clearing, when applicable)

### Requirement: Use deviceID for device update on token refresh

When the app already has a stored deviceID and the push/FCM token changes (e.g. on token refresh), the system SHALL call PUT /device/:deviceID with the new token instead of POST device/save, so the existing device record is updated.

#### Scenario: Update device when deviceID is set

- **WHEN** the user is authenticated, a deviceID is stored, and the FCM token is available or has changed
- **THEN** the system SHALL call PUT /device/:deviceID with platform and pushToken

#### Scenario: Save device when no deviceID

- **WHEN** the user is authenticated, no deviceID is stored, and the FCM token is available
- **THEN** the system SHALL call POST /device/save and SHALL persist the returned deviceID

#### Scenario: Register when token precedes login

- **WHEN** the FCM token is already available and the user later becomes authenticated (same process lifetime)
- **THEN** the system SHALL run the same save-or-update flow as when the token arrives after login, without requiring an FCM token refresh

#### Scenario: DEV and PROD variants

- **WHEN** the app is built as the DEV variant or the PROD variant
- **THEN** the system SHALL register or update the push token with the backend associated with that build’s API configuration (no variant-only skip of device save/update)

### Requirement: Delete device on logout

When the user logs out, the system SHALL call DELETE /device/:deviceID with the stored deviceID if present, and SHALL then clear auth state including the deviceID.

#### Scenario: Delete then logout

- **WHEN** logout is performed and authStore has a non-null deviceID
- **THEN** the system SHALL call DELETE /device/:deviceID (best-effort) and SHALL clear deviceID in the auth store as part of logout

#### Scenario: Delete accepts server success response

- **WHEN** DELETE /device/:deviceID completes with the server’s documented success status for that endpoint
- **THEN** the client SHALL treat the response as success and SHALL not block logout or account teardown solely because the status code differs from 204 if the API contract uses another 2xx
