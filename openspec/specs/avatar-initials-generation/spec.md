## Purpose

Define how channel avatar initials are derived from channel names so output is stable, letter-based, and visually consistent across punctuation-heavy inputs.

## Requirements

### Requirement: Channel initials use letters only
The system SHALL generate channel avatar initials from letters only and MUST ignore punctuation and symbol characters when selecting initials.

#### Scenario: Parenthetical name segment
- **WHEN** a channel name is `Ресторан (Лифшиц)`
- **THEN** the generated initials are `РЛ`

#### Scenario: Punctuation between words
- **WHEN** a channel name contains separators such as `-`, `_`, `.`, `(`, `)`, or multiple spaces
- **THEN** those separators are ignored and initials are built from the first letters of valid text tokens

### Requirement: Initials keep two-character compact format
The system SHALL return up to two initials for non-empty channel names and MUST preserve the current one- or two-character avatar format.

#### Scenario: Single-word channel
- **WHEN** a channel name has one valid token
- **THEN** the generated initials contain one letter from that token

#### Scenario: Multi-word channel
- **WHEN** a channel name has two or more valid tokens
- **THEN** the generated initials contain the first letter from the first two valid tokens
