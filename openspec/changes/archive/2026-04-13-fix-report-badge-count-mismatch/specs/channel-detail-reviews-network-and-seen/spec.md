## ADDED Requirements

### Requirement: Channel detail unread state reconciles with list badge state
Channel detail unread progression SHALL update the same canonical unread-count state that is used by channel list badge rendering for the same report channel.

#### Scenario: Seen success updates shared count
- **WHEN** a `seen` operation succeeds in channel detail
- **THEN** canonical unread count for that channel is updated once and reused by both detail and list surfaces

#### Scenario: Seen failure preserves deterministic state
- **WHEN** a `seen` operation fails after local unread consumption started
- **THEN** the system applies the defined rollback or retry reconciliation strategy without creating list/detail count divergence

### Requirement: Initial detail unread count is sourced through reconciliation
On entering channel detail, the initial unread value SHALL be resolved through the shared reconciliation utility using available list metadata, detail payload data, and pending local deltas.

#### Scenario: Detail opens with conflicting sources
- **WHEN** list unread count and detail unread rows disagree at screen entry
- **THEN** channel detail displays the reconciled canonical unread count and records mismatch diagnostics in development mode
