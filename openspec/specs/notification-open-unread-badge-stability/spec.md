## Purpose

Define and formalize requirements for `notification-open-unread-badge-stability` behavior in the mobile application.

## Requirements

### Requirement: Notification entry resolves unread badge before first stable render
When channel detail is opened from a push notification or deep link on iOS, the system SHALL reconcile unread sources (list metadata, detail payload, and local seen deltas) before presenting a stable unread-badge visibility state.
The UI SHALL NOT show a transient unread badge/strip that is immediately removed by the same entry reconciliation cycle.
The entry reconciliation flow SHALL treat notification open as a stabilization phase and SHALL NOT release that phase until canonical unread state is confirmed after hydration-sensitive updates.
During that stabilization phase, a positive unread value that has already been presented SHALL NOT be downgraded to zero from intermediate recalculations unless seen progression or an equivalent authoritative read signal confirms consumption.
The reconciliation behavior SHALL remain stable whether the target channel row is already present in channels cache at entry time or becomes available only after detail/network hydration.
Stabilization SHALL be scroll-neutral: completing stabilization or applying strip-visibility updates SHALL NOT schedule an additional auto-scroll realignment pass after initial first-unread entry positioning has settled.

#### Scenario: Notification-open with no effective unread after reconciliation
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count to zero
- **THEN** the unread badge/strip is not shown during the first stable render state
- **AND** no short-lived unread flash appears before it is hidden

#### Scenario: Notification-open with remaining unread after reconciliation
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count greater than zero
- **THEN** the unread badge/strip is shown once in its reconciled state
- **AND** the displayed count matches the reconciled canonical unread value

#### Scenario: Notification-open preserves visible unread through hydration rebuild
- **GIVEN** unread badge/strip is already visible after notification entry
- **WHEN** channels cache or detail payload is rehydrated and intermediate recomputation runs
- **THEN** unread UI does not disappear due to an intermediate weaker snapshot
- **AND** it remains visible until canonical stable state confirms a real downshift

#### Scenario: Notification-open cache-hit path stays stable
- **WHEN** channel detail opens from a notification and the channel row already exists in channels cache
- **THEN** unread reconciliation completes without unread strip disappearance
- **AND** no recursive update loop is triggered

#### Scenario: Notification-open cache-miss path stays stable
- **WHEN** channel detail opens from a notification and the channel row is absent in channels cache until network hydration
- **THEN** unread reconciliation converges to one stable unread-strip state after hydration
- **AND** no recursive update loop is triggered

#### Scenario: No post-stabilization cleanup re-scroll
- **GIVEN** initial first-unread entry positioning has already settled
- **WHEN** notification stabilization completes and unread strip transitions to hidden
- **THEN** the controller does not run a second "cleanup" auto-scroll pass

### Requirement: Notification entry unread reconciliation is scoped to entry lifecycle
The system SHALL apply notification-entry unread reconciliation only for notification/deep-link entry contexts.
The system SHALL release notification-entry guard only after stabilization criteria pass, including canonical unread readiness after hydration-sensitive transitions.

#### Scenario: Guard released after stabilized canonical unread
- **WHEN** notification-entry reconciliation reaches stabilized canonical unread state
- **THEN** notification-entry guard is released
- **AND** subsequent unread changes follow normal runtime update rules
