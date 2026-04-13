## Why

On iOS, users see a flicker in the unread badge when opening a channel from notifications: the badge appears briefly and then disappears, which looks like a visual bug. On Android, unread progression inside channel detail works, but after navigating back to the channel list the row badge can stay stale and resets only after re-entering the channel and pressing the scroll-to-latest down-arrow control.

## What Changes

- Define iOS-specific unread lifecycle behavior for notification/deep-link entry so the badge is not shown transiently in an inconsistent state.
- Add a requirement for forced unread-state synchronization after processing the last 1-2 unread reviews so the counter resets without manual refresh.
- Align counter and unread-badge visibility behavior between channel list and channel detail after push-notification open flows, with explicit Android return-to-list synchronization without requiring down-arrow interaction.

## Capabilities

### New Capabilities
- `notification-open-unread-badge-stability`: Stable and predictable unread-badge visibility when opening a channel from notifications on iOS.
- `low-tail-unread-counter-finalization`: Automatic final synchronization of unread state when only 1-2 unread reviews remain.

### Modified Capabilities
- `channel-detail-reviews-network-and-seen`: Update requirements for seen/unread update sequencing when entering from push and when finishing the unread tail.
- `channel-list`: Update requirements for unread-badge synchronization with channel detail after notification-driven navigation and local mark-as-seen, including Android back-navigation from detail.

## Impact

- Affects channel-detail controller and unread lifecycle logic in `src/screens/ChannelDetail/*`, including iOS notification-entry badge visibility calculation and cross-screen counter synchronization.
- Affects unread badge update rules in channel list flows (`src/screens/ChannelList/*` and related store/state layer), with Android-specific return-from-detail consistency behavior.
- Requires delta specs for `channel-detail-reviews-network-and-seen` and `channel-list`, plus new capability specs for notification-open UI stability and low-tail unread finalization.
- No public API changes; scope is limited to client state logic, navigation-driven flows, and UI consistency requirements.
