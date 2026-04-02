## Purpose

Defines the behaviour of `getAvatarLetters` — the utility that derives a 2-letter avatar label from a channel name.

## Requirements

### Requirement: Initials from multi-word name
`getAvatarLetters` SHALL produce initials by taking the first Unicode letter character of the first two letter-bearing segments (segments that contain at least one `\p{L}` character). Purely symbolic segments (e.g. `-`, `—`, `•`, `|`) SHALL be skipped.

#### Scenario: Name with dash separator between words
- **WHEN** channel name is "Товеко - генератор отзывов"
- **THEN** result is "ТГ" (dash segment skipped, "генератор" used as second segment)

#### Scenario: Name with no symbol segments
- **WHEN** channel name is "Кафе Веранда"
- **THEN** result is "КВ"

#### Scenario: Single word name
- **WHEN** channel name is "Сыроварня"
- **THEN** result is "СЫ" (first two chars of trimmed name, uppercased)

#### Scenario: Name with leading/trailing spaces
- **WHEN** channel name is "  My Channel  "
- **THEN** result is "MC"

#### Scenario: Empty name
- **WHEN** channel name is empty string or whitespace only
- **THEN** result is "??"

#### Scenario: Multiple consecutive symbol segments
- **WHEN** channel name is "Alpha — | — Beta"
- **THEN** result is "AB" (all symbol segments between words skipped)
