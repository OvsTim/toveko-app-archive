## Context

Your app uses Firebase Cloud Messaging (FCM) via `@react-native-firebase/messaging`.
`src/hooks/useFcm.ts` already wires two “opened” entry points:
- `onNotificationOpenedApp` (background -> open)
- `getInitialNotification` (cold start -> open)

`App.tsx` registers a notification-opened callback in `FcmEffects` which currently deep-links to a channel when `message.data.channel_id` is present and the user is authenticated.

This change extends that callback so that the opened notification payload is recorded for local inspection/debugging.

## Goals / Non-Goals

**Goals:**
- When the user opens the app by tapping a push notification, record the raw `message.data` payload.
- Navigate to the target channel only when the user is authenticated; when unauthenticated, only record the payload.
- Ensure channel deep-link navigation works reliably on both background taps and cold starts.

**Non-Goals:**
- No changes to the backend push payload contract (payload keys like `channel_id` remain the source of routing).
- No parsing or rendering of `notification.title/body`.
- No guaranteed persistence across app reinstalls (we only keep the latest value).

## Decisions

1. Record the last opened payload by writing to `AsyncStorage` (overwrite-on-write).
   - Rationale: provides a local “record” for debugging without changing backend contracts.

2. Keep the stored payload JSON as `JSON.stringify(cleanedData, null, 2)`.
   - Rationale: `data` is a key/value map; JSON is unambiguous and data-only.

## Risks / Trade-offs

- Navigation and network timing can cause deep-linking to fail if the channels list cache is empty; we mitigate by fetching the list on cold start.
- Very large payloads could make the stored JSON hard to inspect; we will still store the full JSON.

## Migration Plan

No migration required. This change only overwrites a single AsyncStorage key with the latest opened payload.

## Open Questions

- Should the storage key be namespaced by platform/app version? (Current design uses one fixed key.)

