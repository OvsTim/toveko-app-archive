## Why

Push notifications currently cannot deep-link reliably into a specific channel in the app. When a user taps a channel-related notification, we want to open the correct channel context safely, even if the channel is not yet loaded in the client or its type is not known ahead of time, and we must not navigate unauthorised users.

## What Changes

- Define and document a backend push payload contract that includes `account_id`, `device_id`, `channel_id`, and `channel_name` in the notification data.
- On the Go side, populate these fields using `strconv.FormatInt` for IDs when emitting channel-related push notifications.
- On the mobile side, add notification press handling that reads `channel_id` from the push `data` and requests navigation into the corresponding channel.
- Extend navigation so a channel can be opened by `channel_id` alone, without relying on preloaded channel lists or channel type being known at notification time.
- Add handling for cases where the channel is missing or unknown (e.g. show a lightweight loading / fallback state instead of crashing or landing on the wrong screen).
- Add an auth guard so unauthorised users never navigate into any channel from a push notification.

## Capabilities

### New Capabilities
- `push-open-channel-from-notification`: Opening a specific channel when the user taps a channel-related push notification whose data includes `channel_id`.
- `notification-channel-deeplink-fallbacks`: Handling unknown or not-yet-loaded channels when opening from a notification without breaking the user experience.
- `notification-auth-guard`: Preventing navigation from push notifications when the user is unauthorised or lacks access to the target channel.

### Modified Capabilities
- _None yet identified._ If existing specs for push notifications, navigation, or channels impose conflicting behavior, they will be updated in follow-up delta specs.

## Impact

Backend Go services that send channel-related notifications (payload building and data shape), mobile push notification handling, navigation routes and channel-opening flows, and auth/session logic used to decide whether navigation from notifications is allowed.
