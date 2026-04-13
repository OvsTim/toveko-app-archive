## Purpose

Define and formalize requirements for `participants-login-display` behavior in the mobile application.

## Requirements

Purpose: Participant rows show login as primary label with email fallback.


### Requirement: Participant row shows login as primary label
The participants list SHALL display the account's `login` as the primary label (title) for each participant row. When `login` is empty, the system SHALL fall back to displaying `email` so that the row is never blank.

#### Scenario: Row shows login when present
- **WHEN** a participant row is rendered for a `ChannelAccountItem` with a non-empty `login`
- **THEN** the row title SHALL show the value of `login`

#### Scenario: Row falls back to email when login empty
- **WHEN** a participant row is rendered for a `ChannelAccountItem` with an empty or missing `login`
- **THEN** the row title SHALL show the value of `email` so the row remains readable
