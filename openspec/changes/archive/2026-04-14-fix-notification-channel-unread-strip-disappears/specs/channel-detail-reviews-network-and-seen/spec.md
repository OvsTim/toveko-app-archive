## MODIFIED Requirements

### Requirement: Initial detail unread count is sourced through reconciliation
On entering channel detail, the initial unread value SHALL be resolved through shared reconciliation using list metadata, detail payload data, and pending local deltas.
For notification/deep-link entry, unread presentation SHALL run in an entry stabilization phase that survives cache/network hydration churn.
Entry-time reconciliation writes to channels cache MUST be idempotent and MUST NOT push weaker intermediate unread states back into detail if those states would invalidate an already presented unread value before stabilization is complete.

#### Scenario: Detail opens with conflicting sources
- **WHEN** list unread count and detail unread rows disagree at screen entry
- **THEN** channel detail displays the reconciled canonical unread count
- **AND** development diagnostics can describe which source won reconciliation

#### Scenario: Notification entry keeps positive unread until authoritative downshift
- **GIVEN** notification entry has presented unread count greater than zero
- **WHEN** a later hydration pass computes unread zero from a transient weaker snapshot
- **THEN** controller keeps the previously presented unread count during stabilization
- **AND** unread can drop to zero only after seen progression or authoritative stable reconciliation confirms the downshift

#### Scenario: Notification entry with cached channel does not regress after refetch
- **WHEN** channel detail opens from notification with channel row already in cache and a follow-up channels refetch completes
- **THEN** unread strip state remains stable and does not disappear from intermediate recalculation

#### Scenario: Notification entry without cached channel does not regress after hydration
- **WHEN** channel detail opens from notification and the channel row appears only after hydration
- **THEN** unread strip state converges once and stays stable through the first post-hydration reconciliation pass
