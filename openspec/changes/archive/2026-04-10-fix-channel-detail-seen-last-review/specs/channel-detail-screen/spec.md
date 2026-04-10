## MODIFIED Requirements

### Requirement: Pressing scroll-to-latest uses latest-edge seen semantics

On `ChannelDetail`, pressing the floating scroll-to-latest control in an inverted list SHALL send `seen` cursor for the same latest-edge target that represents the bottom "latest" end of the list.

#### Scenario: FAB marks final latest review as seen

- **WHEN** user presses the floating scroll-to-latest control
- **THEN** the app scrolls to latest edge
- **AND** sends `seen` cursor for that latest edge review
