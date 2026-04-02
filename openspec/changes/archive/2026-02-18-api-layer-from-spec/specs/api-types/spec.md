# Spec: API Types (Zod schemas and TypeScript types)

## ADDED Requirements

### Requirement: Zod schemas for all auth request and response shapes

The system SHALL define Zod schemas for every auth-related request body and response body described in docs/API.md: token (username/password request, accessToken response), login (login/password request, token object response), refresh (refreshKey request, token object response). The system SHALL export both the schemas and inferred TypeScript types (e.g. `z.infer<typeof Schema>`).

#### Scenario: Token endpoint types

- **WHEN** a caller needs types for POST /token
- **THEN** the API layer SHALL expose a request schema (username, password) and a response schema (accessToken) and their inferred TS types

#### Scenario: Login and refresh token object shape

- **WHEN** a caller needs the token object type from login or refresh responses
- **THEN** the API layer SHALL expose a schema for the token object (refreshKey, refreshKeyExpires, accessKey, accessKeyExpires, id) and the inferred type

### Requirement: Zod schemas for devices request and response shapes

The system SHALL define Zod schemas for device endpoints: save/update body (platform, pushToken), get response (device object with id, accountID, platform, pushToken, createdAt, updatedAt). The system SHALL export schemas and inferred TypeScript types.

#### Scenario: Device save and get types

- **WHEN** a caller needs types for device save or get
- **THEN** the API layer SHALL expose request/response schemas matching docs/API.md and inferred types

### Requirement: Zod schemas for channels, user, and reviews shapes

The system SHALL define Zod schemas for channel list item, channel accounts item, channel places item; user info object; and review item (all fields per docs/API.md). The system SHALL export schemas and inferred TypeScript types for each.

#### Scenario: Channel and place types

- **WHEN** a caller needs types for channels, channel accounts, or channel places responses
- **THEN** the API layer SHALL expose response schemas (e.g. result arrays with correct item shapes) and inferred types

#### Scenario: User info and reviews types

- **WHEN** a caller needs types for GET /info or GET /reviews/:channelID responses
- **THEN** the API layer SHALL expose user object schema and reviews array item schema with all documented fields and inferred types

### Requirement: Single source of truth from docs/API.md

All schemas SHALL be derived from and SHALL match the request/response shapes documented in docs/API.md. Optional or nullable fields SHALL use Zod's optional/nullable APIs so that runtime parsing rejects invalid payloads.

#### Scenario: Response parsing validates shape

- **WHEN** a response is parsed with the corresponding Zod schema
- **THEN** the parser SHALL succeed only if the payload matches the documented shape and SHALL surface validation errors otherwise
