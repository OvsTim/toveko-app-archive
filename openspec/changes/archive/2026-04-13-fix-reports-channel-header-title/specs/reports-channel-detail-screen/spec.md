## MODIFIED Requirements

### Requirement: Reports channel header shows the channel name

On the Reports channel detail screen, the header title SHALL display the same channel display name used elsewhere for that channel (the `name` from the resolved channel in the channels list for the current `channelId`). The title SHALL NOT rely on a stale or unsupported header prop that does not map to `ChannelDetailHeader`’s `channelName`.

#### Scenario: Header title after channels list resolves

- **GIVEN** the user opens a reporting channel and the channels list includes that channel with a non-empty `name`
- **WHEN** the Reports channel detail screen renders the header
- **THEN** the visible title text matches that channel `name`
- **AND** it is not replaced by the empty-state em dash placeholder solely because the wrong prop was passed to `ChannelDetailHeader`
