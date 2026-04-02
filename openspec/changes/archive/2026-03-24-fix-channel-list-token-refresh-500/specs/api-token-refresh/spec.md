## MODIFIED Requirements

### Requirement: Refresh triggered on 500 with parse-failed/unauthorized body

The API client SHALL attempt automatic token refresh when a request fails with HTTP status 500 and the response body reports a parse-failed auth error. The matcher MUST treat `cause` and `error` values case-insensitively after trimming, and MUST accept both `error = "unathorized"` and `error = "unauthorized"` as equivalent auth-failure indicators.

#### Scenario: 500 with legacy typo body triggers refresh and retry

- **WHEN** an API request returns 500 and the response body is `{"cause":"parse failed","error":"unathorized"}` (or equivalent parsed object) and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 500 with normalized unauthorized body triggers refresh and retry

- **WHEN** an API request returns 500 and the response body is `{"cause":"parse failed","error":"unauthorized"}` (including case and whitespace variants) and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 500 with non-matching auth body does not trigger refresh

- **WHEN** an API request returns 500 and the response body is missing, non-JSON, or does not satisfy both normalized checks (`cause = "parse failed"` and `error in {"unathorized","unauthorized"}`)
- **THEN** the client SHALL NOT attempt token refresh and SHALL reject with the original error

### Requirement: Startup requests recover automatically after token expiration

When the user opens the app with an expired access token but a valid refresh key in persisted auth state, the API client SHALL automatically refresh and retry the first protected requests so startup data loading does not require manual re-login.

#### Scenario: Channels list succeeds after automatic refresh on app entry

- **WHEN** app startup triggers the channels list request with expired access token and valid refresh key
- **THEN** the client SHALL call `POST /refresh`, update stored tokens, and retry channels request with refreshed `Authorization` and `X-Account-Id`
- **AND** channels list response SHALL be returned to the caller from the retried request

#### Scenario: Retry overrides stale headers from initial startup request

- **WHEN** the original protected request config already contains stale `Authorization` or stale `X-Account-Id` at refresh time
- **THEN** the retried request SHALL overwrite those headers with values derived from the refreshed token/store state
- **AND** no stale auth header values SHALL be sent in the retried request
