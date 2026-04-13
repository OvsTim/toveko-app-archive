## ADDED Requirements

### Requirement: Channel badge count uses canonical unread source
For report channels, the channel list unread badge SHALL render the canonical unread count from the shared reconciliation state, not a screen-local or stale derived value.

#### Scenario: Badge after detail seen progression
- **WHEN** the user returns from channel detail after unread reviews were consumed
- **THEN** the channel row badge reflects the updated canonical unread count on next render

#### Scenario: Badge after list refetch
- **WHEN** the channel list refetch completes for a report channel
- **THEN** badge rendering reconciles server unread metadata through the shared consistency contract before displaying count
