# Delta: Channel Detail — reviews query and seen

### Requirement: Programmatic scroll intent gates newest-edge seen finalization

When handling scroll events flagged as programmatic, newest-edge finalization that sends `POST /reviews/:channelID/seen` for the loaded latest review SHALL run only for programmatic navigation that scrolls **to the latest edge** (e.g. scroll-to-latest control). Programmatic scroll **to the first unread** row SHALL NOT trigger that finalization from the same completion path.

#### Scenario: First-unread alignment does not send newest-edge seen

- **WHEN** the list completes a programmatic scroll to the first unread row
- **THEN** the app does not invoke the newest-edge finalize+seen path tied to «arrived at latest edge» for that completion
