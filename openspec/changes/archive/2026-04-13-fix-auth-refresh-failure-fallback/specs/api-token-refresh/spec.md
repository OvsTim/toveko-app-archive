## MODIFIED Requirements

### Requirement: Startup requests recover automatically after token expiration

When the user opens the app with an expired access token but a valid refresh key in persisted auth state, the API client SHALL automatically refresh and retry the first protected requests so startup data loading does not require manual re-login.

#### Scenario: Channels list succeeds after automatic refresh on app entry

- **WHEN** app startup triggers the channels list request with expired access token and valid refresh key
- **THEN** the client SHALL call `POST /refresh`, update stored tokens, and retry channels request with refreshed `Authorization` and `X-Account-Id`
- **AND** channels list response SHALL be returned to the caller from the retried request

## ADDED Requirements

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
