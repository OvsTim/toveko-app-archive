## Purpose

Define and formalize requirements for `notification-open-unread-badge-stability` behavior in the mobile application.

## Requirements

### Requirement: Notification entry resolves unread badge before first stable render
When channel detail is opened from a push notification or deep link on **any platform (iOS or Android)**, the system SHALL reconcile unread sources (list metadata, detail payload, and local seen deltas) before presenting a stable unread-badge visibility state.
The UI SHALL NOT show a transient unread badge, counter, or inline unread marker that is immediately removed by the same entry reconciliation cycle.
The entry reconciliation flow SHALL treat notification open as a stabilization phase and SHALL NOT release that phase until canonical unread state is confirmed after hydration-sensitive updates.
During that stabilization phase, a positive unread value that has already been presented SHALL NOT be downgraded to zero from intermediate recalculations unless seen progression or an equivalent authoritative read signal confirms consumption.
The reconciliation behavior SHALL remain stable whether the target channel row is already present in channels cache at entry time or becomes available only after detail/network hydration.
Stabilization SHALL be scroll-neutral: completing stabilization or applying strip-visibility updates SHALL NOT schedule an additional auto-scroll realignment pass after initial first-unread entry positioning has settled.
The scroll-to-latest FAB badge counter SHALL NOT appear before the notification-entry stabilization phase has completed.
The route unread hint SHALL remain active until the underlying channels cache row confirms an equal or higher unread count, or until the user makes seen progress — whichever comes first. Disabling the hint SHALL NOT cause a visible drop in the displayed unread count.

#### Scenario: Notification-open with no effective unread after reconciliation (iOS)
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count to zero
- **THEN** the unread badge/strip/counter is not shown during the first stable render state
- **AND** no short-lived unread flash appears before it is hidden

#### Scenario: Notification-open with no effective unread after reconciliation (Android)
- **WHEN** an Android user opens channel detail from a notification and reconciliation resolves unread count to zero
- **THEN** the unread badge/strip/counter is not shown during the first stable render state
- **AND** no short-lived unread flash appears before it is hidden

#### Scenario: Notification-open with remaining unread after reconciliation (iOS)
- **WHEN** an iOS user opens channel detail from a notification and reconciliation resolves unread count greater than zero
- **THEN** the unread badge/strip/counter is shown once in its reconciled state
- **AND** the displayed count matches the reconciled canonical unread value

#### Scenario: Notification-open with remaining unread after reconciliation (Android)
- **WHEN** an Android user opens channel detail from a notification and reconciliation resolves unread count greater than zero
- **THEN** the unread badge/strip/counter is shown once in its reconciled state
- **AND** the displayed count matches the reconciled canonical unread value

#### Scenario: Notification-open preserves visible unread through hydration rebuild
- **GIVEN** unread badge/strip/counter is already visible after notification entry
- **WHEN** channels cache or detail payload is rehydrated and intermediate recomputation runs
- **THEN** unread UI does not disappear due to an intermediate weaker snapshot
- **AND** it remains visible until canonical stable state confirms a real downshift

#### Scenario: Notification-open cache-hit path stays stable
- **WHEN** channel detail opens from a notification and the channel row already exists in channels cache
- **THEN** unread reconciliation completes without unread strip/counter disappearance
- **AND** no recursive update loop is triggered

#### Scenario: Notification-open cache-miss path stays stable
- **WHEN** channel detail opens from a notification and the channel row is absent in channels cache until network hydration
- **THEN** unread reconciliation converges to one stable unread state after hydration
- **AND** no recursive update loop is triggered

#### Scenario: No post-stabilization cleanup re-scroll
- **GIVEN** initial first-unread entry positioning has already settled
- **WHEN** notification stabilization completes and unread strip transitions to hidden
- **THEN** the controller does not run a second "cleanup" auto-scroll pass

#### Scenario: FAB badge does not flash before guard release
- **WHEN** channel detail opens from a notification on either platform and the notification-entry guard is active
- **THEN** the FAB badge counter is not shown until the guard releases
- **AND** the FAB scroll button itself does not appear solely because of an intermediate unread count during the guard window

#### Scenario: Route hint removal does not cause visible count drop
- **GIVEN** channel detail is entered from a notification with a route unread hint that exceeds the current cache value
- **WHEN** the route hint is eventually disabled
- **THEN** the displayed unread count does not visibly decrease at the moment of hint removal
- **AND** the hint is only disabled after the cache confirms an equal or higher count, or after seen progress

#### Scenario: Counter does not bounce after user consumes all unread via manual scroll
- **GIVEN** the user opened channel detail from a notification and has manually scrolled through all unread reviews
- **WHEN** the display count reaches zero and the seen cursor is subsequently written to the cache
- **THEN** the counter does not briefly flash back to a positive value
- **AND** the counter remains at zero until genuinely new unread reviews arrive

### Requirement: Notification entry unread reconciliation is scoped to entry lifecycle
The system SHALL apply notification-entry unread reconciliation for notification/deep-link entry contexts on all platforms.
The system SHALL release the notification-entry guard when all of the following hold: channel data is present, reviews data is loaded, the unread baseline is initialized, at least one unread emission has been recorded, and the canonical unread state is stable (either `effectiveUnreadTotal > 0` and `unreadDisplayCount` matches it, or `effectiveUnreadTotal === 0` and the channel row is confirmed present in the channels cache as a non-provisional entry).
The system SHALL NOT rely solely on consecutive baseline-signature changes to determine guard release readiness; the release condition SHALL be evaluable whenever any relevant input changes.

#### Scenario: Guard released after stabilized canonical unread — positive case
- **WHEN** notification-entry reconciliation reaches stable canonical unread state with `effectiveUnreadTotal > 0`
- **AND** `unreadDisplayCount` matches `effectiveUnreadTotal`
- **THEN** notification-entry guard is released
- **AND** subsequent unread changes follow normal runtime update rules

#### Scenario: Guard released after stabilized canonical unread — zero case with confirmed cache
- **WHEN** notification-entry reconciliation reaches stable canonical unread state with `effectiveUnreadTotal === 0`
- **AND** the channel row is present in channels cache as a non-provisional entry (not a placeholder with cursor `(0, 0)`)
- **THEN** notification-entry guard is released
- **AND** subsequent unread changes follow normal runtime update rules

#### Scenario: Guard not released while channel is provisional
- **WHEN** notification-entry reconciliation sees `effectiveUnreadTotal === 0`
- **AND** the channel row is absent from channels cache or is a provisional placeholder
- **THEN** the notification-entry guard is NOT released
- **AND** the guard remains active until the real channel row arrives
