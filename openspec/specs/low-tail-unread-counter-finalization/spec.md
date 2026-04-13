## Purpose

Define and formalize requirements for `low-tail-unread-counter-finalization` behavior in the mobile application.

## Requirements

### Requirement: Unread counter finalizes automatically at low-tail threshold
When unread progression reaches a low-tail window of one or two remaining unread reviews, the system SHALL trigger a final authoritative unread synchronization pass and SHALL reset counter state based on that finalized result without requiring manual user refresh.

#### Scenario: One unread remains after local progression
- **WHEN** local seen progression leaves exactly one unread review
- **THEN** the system performs final unread synchronization automatically
- **AND** the resulting unread counter is updated from the finalized authoritative state

#### Scenario: Two unread remain and both are consumed
- **WHEN** local seen progression enters the two-unread tail and both unread reviews are consumed
- **THEN** final synchronization runs once for that low-tail transition
- **AND** unread counter resolves to zero without pull-to-refresh

### Requirement: Low-tail finalization avoids redundant synchronization storms
Low-tail finalization SHALL be deduplicated per transition into the low-tail window so the system does not issue repeated identical finalization requests for the same progression state.

#### Scenario: Repeated viewability events in low-tail window
- **WHEN** multiple viewability callbacks fire while unread remains within the same low-tail transition
- **THEN** the system reuses one in-flight or completed finalization for that transition
- **AND** does not emit duplicate finalization requests
