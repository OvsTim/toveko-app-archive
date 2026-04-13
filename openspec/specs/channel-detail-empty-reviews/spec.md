## Purpose

Define and formalize requirements for `channel-detail-empty-reviews` behavior in the mobile application.

## Requirements
### Requirement: Reviews field in API response may be absent
`reviewsResponseSchema` SHALL accept a response object where the `reviews` field is absent or `undefined` without throwing a parse error.

#### Scenario: Response without reviews field parses successfully
- **WHEN** the API returns `{}` or `{ reviews: undefined }`
- **THEN** `reviewsByChannel` returns `[]` with no error thrown

#### Scenario: Response with empty reviews array parses successfully
- **WHEN** the API returns `{ reviews: [] }`
- **THEN** `reviewsByChannel` returns `[]` with no error thrown

#### Scenario: Response with reviews array parses successfully
- **WHEN** the API returns `{ reviews: [...] }` with valid items
- **THEN** `reviewsByChannel` returns the parsed items in reversed order (as before)

### Requirement: ChannelDetail screen shows empty placeholder when no reviews
The `ChannelDetailScreen` SHALL render `ChannelDetailEmptyState` when the reviews query succeeds but yields zero items (either from an absent `reviews` field or a genuinely empty array).

#### Scenario: Empty reviews from absent field shows placeholder
- **WHEN** the query succeeds and `reviews.length === 0` due to absent `reviews` field
- **THEN** `ChannelDetailEmptyState` is rendered (not the error state)

#### Scenario: Empty reviews from empty array shows placeholder
- **WHEN** the query succeeds and the API returns `{ reviews: [] }`
- **THEN** `ChannelDetailEmptyState` is rendered

### Requirement: ChannelDetailEmptyState icon wrapper has white background
`ChannelDetailEmptyState` SHALL render the icon wrapper with a white (`#FFFFFF`) background color, matching Figma node `9877-39558` (`Icon / message-square-text` fill `#FFFFFF`).

#### Scenario: Icon wrapper background color is white
- **WHEN** `ChannelDetailEmptyState` is rendered
- **THEN** the icon wrapper view has `backgroundColor: '#FFFFFF'`
