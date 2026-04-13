## MODIFIED Requirements

### Requirement: Notification entry resolves unread badge before first stable render
When channel detail is opened from a push notification or deep link on iOS, the system SHALL reconcile unread sources (list metadata, detail payload, and local seen deltas) before presenting a stable unread-badge visibility state. The UI SHALL NOT show a transient unread badge that is immediately removed by the same entry reconciliation cycle.

#### Scenario: Notification-open with no effective unread after reconciliation
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count to zero
- **THEN** the unread badge is not shown during the first stable render state
- **AND** no short-lived badge flash occurs before it is hidden

#### Scenario: Notification-open with remaining unread after reconciliation
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count greater than zero
- **THEN** the unread badge is shown once in its reconciled state
- **AND** the displayed count matches the reconciled canonical unread value

### Requirement: Notification entry unread reconciliation is scoped to entry lifecycle
The system SHALL apply notification-entry unread reconciliation only for notification/deep-link entry contexts and SHALL release that guard only after unread baseline initialization and first unread emission complete so normal unread progression resumes without transitional flicker.

#### Scenario: Guard released after initial unread stabilization
- **WHEN** notification-entry reconciliation has baseline initialized and first unread value emitted
- **THEN** notification-entry unread guard is released
- **AND** subsequent unread changes follow normal runtime update rules
