## Purpose

Define how the API client refreshes expired/invalid tokens and retries requests after refresh.
## Requirements
### Requirement: Refresh triggered on 401

The API client SHALL attempt automatic token refresh when a request fails with HTTP status 401, unless the failed request was already a refresh request or the client has no refresh key.

#### Scenario: 401 triggers refresh and retry

- **WHEN** an API request returns 401 and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 401 on refresh request forces session reset

- **WHEN** the refresh endpoint request itself returns 401
- **THEN** the client SHALL NOT attempt another refresh
- **AND** the app MUST reset auth session state to unauthenticated and transition to the authorization screen

### Requirement: Refresh triggered on 500 with parse-failed/unauthorized body

The API client SHALL attempt automatic token refresh when a request fails with HTTP status 500 and the response body reports a parse-failed auth error.

The matcher MUST treat `cause` and `error` values case-insensitively after trimming, and MUST accept both `error = "unathorized"` and `error = "unauthorized"` as equivalent auth-failure indicators.

#### Scenario: 500 with legacy typo body triggers refresh and retry

- **WHEN** an API request returns 500 and the response body is `{"cause":"parse failed","error":"unathorized"}` (or equivalent parsed object) and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 500 with normalized unauthorized body triggers refresh and retry

- **WHEN** an API request returns 500 and the response body is `{"cause":"parse failed","error":"unauthorized"}` (including case and whitespace variants) and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 500 with non-matching auth body does not trigger refresh

- **WHEN** an API request returns 500 and the response body is missing, non-JSON, or does not satisfy both normalized checks (`cause = "parse failed"` and `error in {"unathorized","unauthorized"}`)
- **THEN** the client SHALL NOT attempt token refresh and SHALL reject with the original error

#### Scenario: 500 with different cause or error string does not trigger refresh

- **WHEN** an API request returns 500 and the response body has `cause` or `error` set to any other value (e.g. `"unauthorized"`, or a different cause)
- **THEN** the client SHALL NOT attempt token refresh and SHALL reject with the original error

### Requirement: Single refresh flow for auth failures

The API client SHALL use one and the same refresh-and-retry flow whether the auth-failure trigger was 401 or 500 with the parse-failed/unauthorized body. Refresh endpoint, payload, success handling, and retry behavior SHALL be identical in both cases.

Refresh diagnostics MAY be logged only via explicitly gated debug instrumentation and SHALL NOT emit unconditional token-related console warnings in normal app runtime.

#### Scenario: Same behavior for 401 and 500 parse-failed

- **WHEN** the client triggers refresh due to 401 or due to 500 with body `{"cause":"parse failed","error":"unathorized"}` or `{"cause":"parse failed","error":"unauthorized"}`
- **THEN** the client SHALL call the same refresh endpoint with the same payload, apply the same token update from the response, and retry the original request in the same way

#### Scenario: Runtime flow works without unconditional refresh debug logs

- **WHEN** protected requests and refresh retries execute during normal app usage
- **THEN** the refresh-and-retry flow SHALL behave identically while not emitting unconditional `console.warn` messages that include token/refresh diagnostics

### Requirement: Startup requests recover automatically after token expiration

When the user opens the app with an expired access token but a valid refresh key in persisted auth state, the API client SHALL automatically refresh and retry the first protected requests so startup data loading does not require manual re-login.

#### Scenario: Channels list succeeds after automatic refresh on app entry

- **WHEN** app startup triggers the channels list request with expired access token and valid refresh key
- **THEN** the client SHALL call `POST /refresh`, update stored tokens, and retry channels request with refreshed `Authorization` and `X-Account-Id`
- **AND** channels list response SHALL be returned to the caller from the retried request

### Requirement: Refresh requests match curl contract

When the client sends a refresh request (`POST /api/v1/app/refresh`), it SHALL send `Content-Type: application/json` and a JSON body with the single field `refreshKey` (`{ "refreshKey": "<refreshKey>" }`).

For the refresh request specifically, the client SHALL NOT include `Authorization: Bearer ...` and SHALL NOT include the `X-Account-Id` header.

#### Scenario: Explicit refresh() call sends only refreshKey
- **WHEN** the app calls `refresh(refreshKey)` from the auth module
- **THEN** the client SHALL send `POST /api/v1/app/refresh` with JSON body `{ "refreshKey": <refreshKey> }` and SHALL NOT send `Authorization` or `X-Account-Id`

#### Scenario: Interceptor refresh-and-retry call sends only refreshKey
- **WHEN** an API request fails with an auth failure and the client triggers its automatic refresh-and-retry flow
- **THEN** the client SHALL call `POST /api/v1/app/refresh` with JSON body `{ "refreshKey": <currentRefreshKey> }` and SHALL NOT send `Authorization` or `X-Account-Id`

### Requirement: Refresh request includes Authorization header

When calling the refresh endpoint, the API client MUST include the access token that was active when the refresh flow started (the "old" access token) as a Bearer token in the `Authorization` header, in addition to sending the refresh payload.

#### Scenario: Refresh call includes old Bearer token

- **WHEN** the client calls `POST /api/v1/app/refresh` and the client has an access token at refresh start
- **THEN** the refresh request MUST include `Authorization: Bearer <old access token>` and MUST include the existing refresh payload (e.g. JSON with `refreshKey`)

#### Scenario: Old access token is snapshotted at refresh start

- **WHEN** the client starts a refresh flow and the stored access token changes before the refresh request is sent
- **THEN** the client MUST send the access token value that was present at refresh start (not a later value) in the refresh request `Authorization` header

### Requirement: Channels request has one-shot 500 refresh fallback

To protect startup channels UX from backend auth-500 shape drift, the channels request path SHALL support one guarded refresh-and-retry fallback on the first `500` response.

#### Scenario: First opted-in channels 500 triggers refresh

- **WHEN** channels request is marked as one-shot-500-refresh-enabled and receives a `500` response
- **THEN** the client SHALL run one refresh-and-retry attempt
- **AND** SHALL return retried response on success

#### Scenario: One-shot fallback does not loop

- **WHEN** the same opted-in request already consumed its one-shot 500 fallback and receives another `500`
- **THEN** the client SHALL NOT run refresh again for that request
- **AND** SHALL reject the error to the caller

#### Scenario: Non-opted requests keep current 500 behavior

- **WHEN** a request is not opted in for one-shot 500 fallback and returns a non-auth-matching `500`
- **THEN** the client SHALL keep existing behavior and SHALL NOT refresh

### Requirement: Terminal refresh failures force authorization recovery
Any terminal refresh failure outcome in the interceptor refresh flow MUST be treated as unrecoverable for the current session and MUST trigger a forced auth reset to the authorization flow.

#### Scenario: Refresh network failure is terminal for current session
- **WHEN** refresh fails with a terminal network error after the configured refresh retry policy is exhausted
- **THEN** the app MUST reset auth session state to unauthenticated and transition to the authorization screen

#### Scenario: Refresh payload is invalid for authenticated continuation
- **WHEN** refresh response is missing required credentials needed to continue authenticated requests
- **THEN** the app MUST reset auth session state to unauthenticated and transition to the authorization screen

