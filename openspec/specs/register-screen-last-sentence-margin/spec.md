## Purpose

Define and formalize requirements for `register-screen-last-sentence-margin` behavior in the mobile application.

## Requirements

Purpose: Separate the last sentence on the Register screen from the rest of the text with consistent spacing.


### Requirement: Last sentence margin from other text
On the Register screen, the last sentence SHALL have 14 px margin from all other text (margin above the last sentence so it is visually separated).

#### Scenario: Register screen visible
- **WHEN** the Register screen is shown
- **THEN** the last sentence has marginTop 14 (or equivalent 14 px spacing from the text above it)
