## MODIFIED Requirements

### Requirement: Channels list shows only active channels

On the Channels list screen, the app SHALL show only channels where `active` is true. Channels with `active` false SHALL NOT appear as rows in the list. Search filtering SHALL apply only to this active subset. The empty state when there are no channels (including when the API returns `undefined` or an empty array) SHALL reflect “У вас отсутствуют связанные каналы”.

#### Scenario: Mixed active and inactive in API response

- **WHEN** the channels list API returns both active and inactive channels
- **THEN** only active channels appear as rows on the Channels list screen

#### Scenario: Search with inactive-only match

- **WHEN** the user enters a search query that would match only an inactive channel’s name
- **THEN** the list shows no matching rows (same as no results for active channels)

#### Scenario: All channels inactive

- **WHEN** every channel in the response has `active` false
- **THEN** the Channels list shows the empty state appropriate for having no channels to display (not an error state)

#### Scenario: API returns undefined

- **WHEN** the channels list API returns `undefined` instead of an array
- **THEN** the system treats it as an empty list and shows the empty state appropriate for having no channels to display
