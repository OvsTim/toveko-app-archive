## MODIFIED Requirements

### Requirement: Channel badge count uses canonical unread source

For report channels, the channel list unread badge SHALL render the canonical unread count from the shared reconciliation state, not a screen-local or stale derived value. After notification-driven channel opens and low-tail seen progression in channel detail, the list badge SHALL converge to the same finalized unread state without requiring manual list refresh or an additional in-detail down-arrow (scroll-to-latest) action.

#### Scenario: Badge after detail seen progression

- **WHEN** the user returns from channel detail after unread reviews were consumed
- **THEN** the channel row badge reflects the updated canonical unread count on next render

#### Scenario: Badge after list refetch

- **WHEN** the channel list refetch completes for a report channel
- **THEN** badge rendering reconciles server unread metadata through the shared consistency contract before displaying count

#### Scenario: Badge after notification-open reconciliation

- **WHEN** the user opens a report channel from notification and returns to list
- **THEN** the list badge reflects the same reconciled unread result as channel detail
- **AND** does not keep a stale pre-entry unread value

#### Scenario: Badge clears after low-tail finalization

- **WHEN** channel detail consumes the final one or two unread reviews and performs finalization sync
- **THEN** the corresponding channel-list badge resets to zero without requiring pull-to-refresh

#### Scenario: Android back-navigation does not require down-arrow side effect

- **WHEN** an Android user consumes unread reviews in channel detail and navigates back to channel list
- **THEN** the list badge reflects finalized unread state immediately after return
- **AND** no additional re-entry into the channel and no down-arrow tap is required to clear stale count
