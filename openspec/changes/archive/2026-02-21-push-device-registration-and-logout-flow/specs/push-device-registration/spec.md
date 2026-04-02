# Spec: Push device registration (POST on auth + token refresh)

## ADDED Requirements

### Requirement: Register device when authenticated and FCM token is available

The system SHALL call POST /api/v1/app/device/save with platform and pushToken whenever the user is authenticated and an FCM token is available. The system SHALL use the existing device save API (e.g. deviceSave(platform, pushToken)); platform SHALL be derived from the runtime (e.g. Platform.OS). No device id SHALL be stored; the API returns 204 No Content.

#### Scenario: Register after auth when token exists

- **WHEN** the user becomes authenticated (e.g. after successful login) and the app has an FCM token
- **THEN** the system SHALL call POST device/save with that token and the current platform

#### Scenario: Register on FCM token refresh when authenticated

- **WHEN** the user is authenticated and the FCM token is refreshed (e.g. onTokenRefresh)
- **THEN** the system SHALL call POST device/save again with the new token and the current platform

#### Scenario: No registration when not authenticated

- **WHEN** the user is not authenticated
- **THEN** the system SHALL NOT call POST device/save regardless of FCM token

#### Scenario: No device id or PUT/DELETE

- **WHEN** device registration is performed
- **THEN** the system SHALL NOT persist or use any device id from the response and SHALL NOT call PUT or DELETE device endpoints
