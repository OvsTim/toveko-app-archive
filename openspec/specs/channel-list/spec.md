## Purpose

Define and formalize requirements for `channel-list` behavior in the mobile application.

## Requirements

### Requirement: Channel list avatar opens channel detail

The channel list SHALL navigate to the channel detail experience when the user presses the row avatar. For reporting channels, the system SHALL use the reporting channel detail route; for all other channels, the system SHALL use the standard channel detail route. The system SHALL NOT navigate to channel info from the avatar press alone.

#### Scenario: Non-reporting channel avatar

- **WHEN** the user presses the avatar on a non-reporting channel row
- **THEN** the app navigates to the screen mapped from `ChannelDetail` with that channel’s id (and existing avatar shape params as today)

#### Scenario: Reporting channel avatar

- **WHEN** the user presses the avatar on a reporting channel row
- **THEN** the app navigates to the screen mapped from `ReportsChannelDetail` with that channel’s id (and existing params as today)

### Requirement: Channel list row including title opens channel detail

The channel list SHALL navigate to channel detail when the user presses the channel name text or any other primary area of the row (avatar, badge, message padding). The list SHALL NOT navigate to `ChannelInfo` from these presses.

#### Scenario: Channel name press

- **WHEN** the user presses the channel name text on a list row
- **THEN** the app navigates to the same channel detail destination as for the avatar for that row (including reporting vs non-reporting routing) and does not navigate to `ChannelInfo`

#### Scenario: Badge or message padding press

- **WHEN** the user presses the message row area (e.g. near the unread badge)
- **THEN** the app navigates to the same channel detail destination as for the avatar for that row (including reporting vs non-reporting routing)

### Requirement: Channels list shows only active channels

On the Channels list screen, the app SHALL show only channels where `active` is true. Channels with `active` false SHALL NOT appear as rows in the list. Search filtering SHALL apply only to this active subset. The empty state when there are no channels to display SHALL match the Channels / No layout in Figma (`12735:4382`).

#### Scenario: Mixed active and inactive in API response

- **WHEN** the channels list API returns both active and inactive channels
- **THEN** only active channels appear as rows on the Channels list screen

#### Scenario: Search with inactive-only match

- **WHEN** the user enters a search query that would match only an inactive channel’s name
- **THEN** the list shows no matching rows (same as no results for active channels)

#### Scenario: All channels inactive

- **WHEN** every channel in the response has `active` false
- **THEN** the Channels list shows the empty state appropriate for having no channels to display (not an error state)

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
