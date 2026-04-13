## Purpose

Define and formalize requirements for `api-client-channel-reviews-cursor` behavior in the mobile application.

## Requirements


### Requirement: Channel list items include unread and cursor fields from the API

The client SHALL parse each element of `GET /channels` `result` with a schema that includes: `unreadCount` (number), `lastSeenTimeCreated` (number), and `lastSeenReviewID` (number), in addition to the fields already validated for a channel item, matching `docs/API.md` §3.1.

#### Scenario: Successful channels list parse

- **WHEN** the API returns `200` with a `result` array whose objects include the §3.1 fields
- **THEN** `channelsList` returns typed items that expose those properties on `ChannelItem`

#### Scenario: Coercion of `result` still applies

- **WHEN** the response body has a non-array `result`
- **THEN** the client still coerces `result` to an array before per-item validation per the channels list normalization rules

### Requirement: Reviews seen cursor update

The client SHALL provide a function that sends `POST /reviews/:channelID/seen` with JSON body `{ "reviewID": number, "timeCreated": number }` using the shared `apiClient`, with `channelID` in the path and account identity from existing headers (`docs/API.md` §5.2).

#### Scenario: Server accepts update

- **WHEN** the server responds with `204 No Content` to the seen request
- **THEN** the function resolves without requiring a response body

#### Scenario: Authenticated request

- **WHEN** the app has a valid access token and account id in the auth store
- **THEN** the seen request includes `Authorization` and `X-Account-Id` like other authenticated app routes
