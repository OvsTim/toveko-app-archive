## Why

When a user taps a push notification, the app can deep-link into the right screen, but we currently cannot easily inspect the raw `data` payload that the user tapped.

This change records the opened push `data` payload (for local inspection/debugging) when the app opens due to that push tap.

## What Changes

- On push notification open (both background-tap and cold start), record `message.data` locally.
- Improve push-open routing so channel navigation works reliably even when the channels list cache is empty.
  - Navigation occurs only when the user is authenticated.

## Capabilities

### New Capabilities

- `push-open-alert-data`: record the raw FCM `data` payload on app open caused by notification press.

### Modified Capabilities

<!-- None -->

## Impact

- `App.tsx` notification-opened handling (FCM “press/open” handler)
- Adds `AsyncStorage` usage for recording the last opened payload

