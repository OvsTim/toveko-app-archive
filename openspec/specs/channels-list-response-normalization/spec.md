## Purpose

Define and formalize requirements for `channels-list-response-normalization` behavior in the mobile application.

## Requirements

### Requirement: Channels list `result` coerced to an array before item validation

When parsing the successful response body for the channels list request, the client SHALL coerce the `result` field to a JavaScript array before validating channel items. Any value that is not an array (including `null`, objects, or primitives) SHALL be treated as an empty array.

#### Scenario: `result` is a valid array

- **WHEN** the response body has `result` set to a JSON array (possibly empty)
- **THEN** validation runs on that array and each element against the channel item schema

#### Scenario: `result` is null or not an array

- **WHEN** the response body has `result` set to `null`, a non-array object, a string, or another non-array value
- **THEN** the client treats `result` as `[]` and completes parsing without a schema failure attributable to `result` not being an array

#### Scenario: Coerced empty list and UI

- **WHEN** `result` was coerced to `[]` and the user is on the Channels list with no search query
- **THEN** the app shows the no-channels empty state (not a global parse error screen for this case)
