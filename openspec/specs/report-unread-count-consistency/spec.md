## Purpose

Define and formalize requirements for `report-unread-count-consistency` behavior in the mobile application.

## Requirements

### Requirement: Shared unread count consistency contract

The system SHALL provide a shared unread-count consistency contract for report channels so that channel list badges and channel detail unread indicators derive from the same canonical state model.

#### Scenario: Entering channel keeps count consistent

- **WHEN** a user opens a report channel from the channel list
- **THEN** the unread count shown in channel detail matches the canonical count used for that channel row badge

#### Scenario: Consuming unread updates canonical count

- **WHEN** unread reviews are consumed in channel detail and seen progression is recorded
- **THEN** subsequent channel list badge rendering uses the same updated canonical count without stale divergence

### Requirement: Deterministic reconciliation on disagreement

The system SHALL apply deterministic reconciliation rules when server list count, detail-derived unread rows, and local seen deltas disagree for the same channel.

#### Scenario: List and detail mismatch after fetch

- **WHEN** list payload unread count and detail-derived unread count differ for one channel
- **THEN** the system computes a reconciled canonical count using defined precedence rules and exposes one value to both surfaces

#### Scenario: Temporary network lag with pending seen

- **WHEN** a seen request is pending and server responses still include previous unread state
- **THEN** the system preserves monotonic local progression and reconciles back to server state at the next synchronization point

### Requirement: Mismatch diagnostics for debugging

The system SHALL emit structured diagnostics in development mode when list and detail unread counts diverge outside allowed transient windows.

#### Scenario: Unexpected persistent mismatch

- **WHEN** divergence remains after a synchronization point
- **THEN** the system logs channel identifier, source counts, pending seen deltas, and the triggering synchronization event
