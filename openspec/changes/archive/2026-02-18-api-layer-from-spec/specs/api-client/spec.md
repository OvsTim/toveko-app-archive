# Spec: API Client (global axios instance and interceptors)

## ADDED Requirements

### Requirement: Single global axios instance for Toweco API

The system SHALL provide one axios instance used for all Toweco API requests. The instance SHALL have base URL and path prefix configured so that requests resolve to `https://api-v5.toweco.ru/api/v1/app` (or equivalent). All domain API modules (auth, devices, channels, user, reviews) SHALL use this instance and SHALL NOT create separate axios instances for the same API.

#### Scenario: All requests use same base

- **WHEN** any domain module performs a request (e.g. GET /channels)
- **THEN** the request SHALL be sent through the global instance and SHALL hit the correct base URL and prefix

### Requirement: Request interceptor attaches auth and account headers from store

The system SHALL attach `Authorization: Bearer <accessToken>` and `X-Account-Id: <accountId>` to every request when the auth store has a non-null accessToken and accountId. The interceptor SHALL read these values from the persisted MobX auth store (singleton). The interceptor SHALL NOT attach the user's access token to requests targeting auth endpoints (e.g. /token, /login, /refresh).

#### Scenario: Authenticated request gets headers

- **WHEN** a request is made to an endpoint that requires auth (e.g. GET /info) and the store has accessToken and accountId set
- **THEN** the request SHALL include `Authorization: Bearer <accessToken>` and `X-Account-Id: <accountId>` from the store

#### Scenario: Auth endpoints do not get user token

- **WHEN** a request is made to /token, /login, or /refresh
- **THEN** the request SHALL NOT include the stored access token in the Authorization header (so login/refresh are not sent the user's current token)

### Requirement: Response interceptor handles 401 with optional refresh

On a 401 response, the system SHALL attempt token refresh once when the store has a non-null refreshKey: call the refresh endpoint, update the store with the new token (accessKey → accessToken, refreshKey), then retry the original request. The refresh request itself SHALL NOT trigger the same 401 retry logic. If refresh is absent or fails, the interceptor SHALL reject and SHALL NOT retry again.

#### Scenario: 401 triggers refresh and retry

- **WHEN** a request returns 401 and the store has refreshKey set
- **THEN** the client SHALL call the refresh endpoint, update the store with the new tokens, and retry the original request once

#### Scenario: No infinite retry on refresh failure

- **WHEN** the refresh request returns 401 or fails
- **THEN** the client SHALL reject and SHALL NOT retry the original request again

### Requirement: Client has no business logic

The API client (instance and interceptors) SHALL only handle transport, base URL, and headers. It SHALL NOT contain domain logic (e.g. parsing business rules or screen-specific behavior).

#### Scenario: Interceptors only modify config or handle refresh

- **WHEN** the request or response interceptor runs
- **THEN** it SHALL only set headers, read/write the auth store for tokens, or perform the single refresh-and-retry flow; it SHALL NOT implement other business rules
