## MODIFIED Requirements

### Requirement: Notification entry resolves unread badge before first stable render
When channel detail is opened from a push notification or deep link on iOS, the system SHALL reconcile unread sources (list metadata, detail payload, and local seen deltas) before presenting a stable unread-badge visibility state. The UI SHALL NOT show a transient unread badge that is immediately removed by the same entry reconciliation cycle.

The reconciliation flow SHALL NOT trigger recursive state/cache update loops. If computed unread values are unchanged, cache synchronization writes MUST be treated as no-ops.

#### Scenario: Notification-open with no effective unread after reconciliation
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count to zero
- **THEN** the unread badge is not shown during the first stable render state
- **AND** no short-lived badge flash occurs before it is hidden

#### Scenario: Notification-open with remaining unread after reconciliation
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count greater than zero
- **THEN** the unread badge is shown once in its reconciled state
- **AND** the displayed count matches the reconciled canonical unread value

#### Scenario: Notification-open reconciliation does not recurse on unchanged cache value
- **WHEN** notification-entry unread reconciliation attempts to write the same unread value already stored in channels cache
- **THEN** the controller SHALL treat the write as a no-op
- **AND** the screen SHALL NOT enter a render loop or throw `Maximum update depth exceeded`
