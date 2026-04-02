# Spec: API Channels (channel endpoints)

## ADDED Requirements

### Requirement: List channels endpoint

The system SHALL expose a function that sends GET /channels with no body. The response SHALL be parsed and SHALL return the typed result array (channel list). Each channel item SHALL match the schema (id, createdAt, updatedAt, name, description, logo, active, includedIn, turnedOffIn, channelType).

#### Scenario: Get all channels for account

- **WHEN** a caller invokes the list channels function
- **THEN** the system SHALL send GET /channels and SHALL return the parsed result array of channel objects

### Requirement: Channel accounts endpoint

The system SHALL expose a function that sends GET /channel/:channelID/accounts with channelID in the path. The response SHALL be parsed and SHALL return the typed result array (account list: id, login, name, email, idClient).

#### Scenario: Get accounts for channel

- **WHEN** a caller invokes the channel accounts function with a channel ID
- **THEN** the system SHALL send GET /channel/:channelID/accounts and SHALL return the parsed result array

### Requirement: Channel places endpoint

The system SHALL expose a function that sends GET /channel/:channelID/places with channelID in the path. The response SHALL be parsed and SHALL return the typed result array (place list: id, nameClient, address, nameReal).

#### Scenario: Get places for channel

- **WHEN** a caller invokes the channel places function with a channel ID
- **THEN** the system SHALL send GET /channel/:channelID/places and SHALL return the parsed result array

### Requirement: All channel requests use global client and types

All channel API functions SHALL use the global axios instance and SHALL use request/response types from the api-types capability.

#### Scenario: Channel module uses shared client

- **WHEN** any channel API function is called
- **THEN** the request SHALL go through the global API client and SHALL use the same auth and interceptors
