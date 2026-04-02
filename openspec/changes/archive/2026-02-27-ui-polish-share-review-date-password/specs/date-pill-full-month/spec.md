## ADDED Requirements

### Requirement: Date pill shows full month name
The channel detail sticky date pill SHALL display the day with the full month name in the appropriate grammatical form (e.g. Russian genitive: января, февраля, …, декабря), not abbreviated (e.g. not янв, фев).

#### Scenario: Non-today date shows full month
- **WHEN** the user views channel detail and the sticky pill shows a date that is not today
- **THEN** the pill text shows the day and full month name (e.g. "27 февраля")

#### Scenario: Today unchanged
- **WHEN** the visible section is today
- **THEN** the pill SHALL still show "Сегодня" as before
