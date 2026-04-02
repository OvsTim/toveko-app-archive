## ADDED Requirements

### Requirement: Channel avatar initials SHALL be visually centered
The system SHALL render channel avatar initials visually centered within avatar containers in all channel list surfaces.

#### Scenario: Centered initials in channel list surfaces
- **WHEN** a channel item avatar is rendered in any channel list surface
- **THEN** the initials appear centered both horizontally and vertically within the avatar bounds

### Requirement: Android font padding SHALL be disabled for channel avatar initials
The system SHALL disable Android font padding for channel avatar initials to avoid baseline offset and preserve vertical centering.

#### Scenario: Android avatar text rendering
- **WHEN** channel avatar initials are rendered on Android
- **THEN** avatar label text is rendered with font padding disabled and remains visually centered in the avatar

### Requirement: Channel list avatar label styling SHALL use a shared tokenized style
The system SHALL use one shared avatar label text style/token for channel list surfaces to prevent per-screen alignment drift and keep behavior consistent.

#### Scenario: Shared style adoption across channel list surfaces
- **WHEN** channel list avatar labels are styled in different channel list surfaces
- **THEN** they reference the same shared avatar label style/token with consistent centering behavior

### Requirement: Scope SHALL remain limited to channel list surfaces
The system SHALL apply this centering change only to channel list surfaces in this change set.

#### Scenario: Non-channel-list avatar surfaces are unchanged
- **WHEN** avatar labels are rendered outside channel list surfaces
- **THEN** their behavior remains unchanged by this change
