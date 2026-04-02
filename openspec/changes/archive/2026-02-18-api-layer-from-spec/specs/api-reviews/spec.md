# Spec: API Reviews (reviews by channel)

## ADDED Requirements

### Requirement: Reviews by channel endpoint

The system SHALL expose a function that sends GET /reviews/:channelID with channelID in the path. The response SHALL be parsed and SHALL return the typed reviews array. Each review item SHALL match the schema (reviewID, time_created_raw, timezone, providerSign, providerName, locationName, locationAddress, userName, userUrl, reviewBody, reviewUrl, answerId, placeId, providerIdReview, telegramID, accountID, clientID, ownerId, rating, telegramSendRatingPack, isTeam, id_location, channels_settings_id, id_channel, id_place, createdAt, ratingView, message, answerUrl) per docs/API.md.

#### Scenario: Get reviews for channel

- **WHEN** a caller invokes the reviews function with a channel ID
- **THEN** the system SHALL send GET /reviews/:channelID and SHALL return the parsed reviews array

### Requirement: Reviews request uses global client and types

The reviews API function SHALL use the global axios instance and SHALL use the review response types from the api-types capability.

#### Scenario: Reviews module uses shared client

- **WHEN** the reviews function is called
- **THEN** the request SHALL go through the global API client and SHALL receive the same interceptors (auth, refresh on 401)
