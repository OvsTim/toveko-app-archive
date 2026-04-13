## MODIFIED Requirements

### Requirement: Initial detail unread count is sourced through reconciliation
On entering channel detail, the initial unread value SHALL be resolved through the shared reconciliation utility using available list metadata, detail payload data, and pending local deltas. For notification/deep-link entry, the unread badge visibility SHALL be gated by this entry reconciliation so intermediate unreconciled badge states are not rendered as stable UI.
The same reconciliation contract SHALL apply for both entry states: channel row already available in channels cache and channel row becoming available only after detail/network hydration.
Entry-time reconciliation writes to channels cache MUST be idempotent and MUST NOT trigger recursive render/update loops when resulting values are unchanged.

#### Scenario: Detail opens with conflicting sources
- **WHEN** list unread count and detail unread rows disagree at screen entry
- **THEN** channel detail displays the reconciled canonical unread count and records mismatch diagnostics in development mode

#### Scenario: Notification entry does not flash transient badge
- **WHEN** channel detail is opened from a push notification on iOS and reconciliation settles unread to zero
- **THEN** the unread badge is not shown transiently before being hidden

#### Scenario: Notification entry with cached channel does not recurse
- **WHEN** channel detail opens from push/deep link and channels cache already contains the target channel row
- **THEN** entry reconciliation converges without recursive cache/render updates
- **AND** the screen does not throw `Maximum update depth exceeded`

#### Scenario: Notification entry without cached channel does not recurse
- **WHEN** channel detail opens from push/deep link and channels cache receives the target channel row only after network hydration
- **THEN** entry reconciliation converges to the canonical unread state after hydration
- **AND** the screen does not throw `Maximum update depth exceeded`
