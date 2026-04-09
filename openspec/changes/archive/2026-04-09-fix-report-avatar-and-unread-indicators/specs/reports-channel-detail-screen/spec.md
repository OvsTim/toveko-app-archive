## MODIFIED Requirements

### Requirement: Header matches channel header typography and interactions

The reports channel avatar/icon rendering SHALL be visually consistent across iOS and Android for the same channel type and data source.

If the reporting icon asset cannot be rendered on a platform, the avatar SHALL fall back to standard avatar initials rendering instead of showing a platform placeholder glyph.

#### Scenario: Reporting avatar fallback keeps cross-platform consistency

- **GIVEN** a reporting channel is shown in channel list or reports header
- **WHEN** the reporting icon asset fails to decode/render on a device
- **THEN** the avatar falls back to initials rendering
- **AND** the user does not see a platform-default placeholder icon
