## Why

When the app is opened from a notification while it is killed (cold start), navigation to the target channel can be lost.

The root cause is a timing race:
- `useFcm` calls `getInitialNotification(...)` during its effect.
- `FcmEffects` registers `setNotificationOpenedHandler(...)` in its own `useEffect`.
- If `getInitialNotification` resolves before `FcmEffects` has registered the opened handler, `openedHandlerRef.current` is still `null`, so the initial notification is effectively dropped.

Background (`onNotificationOpenedApp`) is usually fine because the app is already running and the handler is registered by the time the event fires.

## What Changes

- Queue the “notification opened” message inside `useFcm` when `getInitialNotification(...)` resolves but no opened handler is registered yet.
- Flush the queued message immediately when `setNotificationOpenedHandler(...)` is later registered.
- Apply the same queue/flush logic for `onNotificationOpenedApp(...)` for consistent behavior.

## Capabilities

### New Capabilities

- `push-open-channel-on-killed-state`: Ensure navigation from a notification tap works even when the app cold-starts and the opened handler is registered slightly after `getInitialNotification`.

### Modified Capabilities

- “Cold start push open” behavior becomes reliable (no handler registration race).

## Impact

- `src/hooks/useFcm.ts`: add a small queued-message mechanism for the notification-opened handler.
- Push navigation flow remains the same (still uses `message.data.channel_id` and existing `FcmEffects` + navigation pending logic).

