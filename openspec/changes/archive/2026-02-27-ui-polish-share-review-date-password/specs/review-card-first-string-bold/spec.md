## ADDED Requirements

### Requirement: First string of each row is bold on review card
The review card SHALL render the first string of each logical row in bold. This applies to the title row (e.g. location name such as Нетмонет, Сыроварня), the source/date row (e.g. provider name such as Контакт), and the author row (the label "Автор").

#### Scenario: Title row first string bold
- **WHEN** a review card is shown with a location name
- **THEN** the location name (first string of the title row) is displayed in bold

#### Scenario: Source row first string bold
- **WHEN** a review card is shown with provider and date (e.g. "Нетмонет, DD.MM.YYYY HH:mm")
- **THEN** the provider name (first segment of that row) is displayed in bold

#### Scenario: Author label bold
- **WHEN** a review card is shown with an author
- **THEN** the "Автор:" label (first string of the author row) is displayed in bold
