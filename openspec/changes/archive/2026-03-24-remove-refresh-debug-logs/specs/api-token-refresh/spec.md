## MODIFIED Requirements

### Requirement: Single refresh flow for auth failures

The API client SHALL use one and the same refresh-and-retry flow whether the auth-failure trigger was 401 or 500 with the parse-failed/unauthorized body. Refresh endpoint, payload, success handling, and retry behavior SHALL be identical in both cases.

Refresh diagnostics MAY be logged only via explicitly gated debug instrumentation and SHALL NOT emit unconditional token-related console warnings in normal app runtime.

#### Scenario: Same behavior for 401 and 500 parse-failed

- **WHEN** the client triggers refresh due to 401 or due to 500 with body `{"cause":"parse failed","error":"unathorized"}` or `{"cause":"parse failed","error":"unauthorized"}`
- **THEN** the client SHALL call the same refresh endpoint with the same payload, apply the same token update from the response, and retry the original request in the same way

#### Scenario: Runtime flow works without unconditional refresh debug logs

- **WHEN** protected requests and refresh retries execute during normal app usage
- **THEN** the refresh-and-retry flow SHALL behave identically while not emitting unconditional `console.warn` messages that include token/refresh diagnostics
