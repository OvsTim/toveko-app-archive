# Spec: API User (user info endpoint)

## ADDED Requirements

### Requirement: User info endpoint

The system SHALL expose a function that sends GET /info with no body. The response SHALL be parsed with the user info schema and SHALL return the typed user object (id, name, clientId, clientName, login, telegram, domain, lastLoginTime, countPlaces, emailSendRating, telegramSendRating, admin, superAdmin, isTeam, darkTheme, responsibilityAutoReplies, autoRepliesAvailable).

#### Scenario: Get current user info

- **WHEN** a caller invokes the user info function
- **THEN** the system SHALL send GET /info and SHALL return the parsed user object

### Requirement: User info request uses global client and types

The user API function SHALL use the global axios instance (auth and X-Account-Id attached by interceptor). The response shape SHALL use the type defined in the api-types capability.

#### Scenario: User module uses shared client

- **WHEN** the user info function is called
- **THEN** the request SHALL go through the global API client and SHALL receive the same interceptors (auth, refresh on 401)
