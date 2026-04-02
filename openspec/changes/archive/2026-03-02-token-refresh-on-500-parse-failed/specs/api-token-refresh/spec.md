# api-token-refresh

## ADDED Requirements

### Requirement: Refresh triggered on 401

The API client SHALL attempt automatic token refresh when a request fails with HTTP status 401, unless the failed request was already a refresh request or the client has no refresh key.

#### Scenario: 401 triggers refresh and retry

- **WHEN** an API request returns 401 and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 401 on refresh request does not retry again

- **WHEN** the refresh endpoint request itself returns 401
- **THEN** the client SHALL NOT attempt another refresh and SHALL reject with the original error

### Requirement: Refresh triggered on 500 with parse-failed/unauthorized body

The API client SHALL attempt automatic token refresh when a request fails with HTTP status 500 and the response body is a JSON object with `cause` equal to `"parse failed"` and `error` equal to `"unathorized"` (exact string as returned by the backend).

#### Scenario: 500 with matching body triggers refresh and retry

- **WHEN** an API request returns 500 and the response body is `{"cause":"parse failed","error":"unathorized"}` (or equivalent parsed object) and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 500 with non-matching body does not trigger refresh

- **WHEN** an API request returns 500 and the response body is missing, non-JSON, or does not have both `cause === "parse failed"` and `error === "unathorized"`
- **THEN** the client SHALL NOT attempt token refresh and SHALL reject with the original error

#### Scenario: 500 with different cause or error string does not trigger refresh

- **WHEN** an API request returns 500 and the response body has `cause` or `error` set to any other value (e.g. `"unauthorized"`, or a different cause)
- **THEN** the client SHALL NOT attempt token refresh and SHALL reject with the original error

### Requirement: Single refresh flow for auth failures

The API client SHALL use one and the same refresh-and-retry flow whether the auth-failure trigger was 401 or 500 with the parse-failed/unauthorized body. Refresh endpoint, payload, success handling, and retry behavior SHALL be identical in both cases.

#### Scenario: Same behavior for 401 and 500 parse-failed

- **WHEN** the client triggers refresh due to 401 or due to 500 with body `{"cause":"parse failed","error":"unathorized"}`
- **THEN** the client SHALL call the same refresh endpoint with the same payload, apply the same token update from the response, and retry the original request in the same way
