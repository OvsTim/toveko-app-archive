## Purpose

Define and formalize requirements for `review-card-address-title` behavior in the mobile application.

## Requirements

Purpose: First word of address in semibold on review cards.


### Requirement: Address first word as title
The review card SHALL display the location/address line with the first word in semibold (title style) and the remainder in regular weight. If the address has no space, the entire string SHALL use the title style.

#### Scenario: Address with multiple words
- **WHEN** the review card shows place text with more than one word (e.g. "Cafe Name, Street 1")
- **THEN** the first word is rendered in semibold and the rest in regular weight

#### Scenario: Address with single word
- **WHEN** the review card shows place text with no space
- **THEN** the whole string is rendered in semibold (title) style

#### Scenario: No address
- **WHEN** there is no location name or address
- **THEN** no address line is shown (unchanged behavior)
