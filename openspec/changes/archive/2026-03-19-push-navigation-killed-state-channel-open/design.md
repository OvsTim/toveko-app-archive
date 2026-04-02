# Design: Queue notification-opened for cold start

## Context

- The notification “tap” flow is implemented in React Native in two parts:
  - `src/hooks/useFcm.ts` listens for opened notifications via `onNotificationOpenedApp(...)` and cold-start via `getInitialNotification(...)`.
  - `src/App.tsx` registers the actual navigation handler via `FcmEffects` using `setNotificationOpenedHandler(...)`.

- `useFcm.ts` currently calls the opened handler via `openedHandlerRef.current?.(message)`.
- `FcmEffects` registers `openedHandlerRef` in a `useEffect`, which may run slightly after `useFcm` resolves `getInitialNotification(...)` on cold start.

## Goals / Non-Goals

**Goals**

- Make cold-start notification tap navigation reliable by preventing the opened message from being dropped when the handler is not registered yet.
- Keep routing logic unchanged (still determined by `message.data.channel_id` and existing navigation helpers).

**Non-Goals**

- No changes to the backend payload contract.
- No changes to auth guards or navigation destinations.

## Decisions

1. **Queue inside `useFcm`**

   When `getInitialNotification(...)` returns a notification and `openedHandlerRef.current` is `null`, store that message in a `queuedOpenedMessageRef`.

2. **Flush when handler is registered**

   When `setNotificationOpenedHandler(cb)` is called and a queued message exists, call `cb(queued)` immediately and clear the queue.

3. **Use the same queue for background “opened”**

   Even though the background path usually won’t race, `onNotificationOpenedApp` will use the same “call handler or queue” helper so behavior stays consistent.

4. **Retry pending navigation until the navigator is ready**

   If navigation is requested before `navigationRef.isReady()`, the navigation helper stores a pending `channelId`.
   That pending id must be processed even if the initial `NavigationContainer` `onReady` timing was missed, so we schedule a short retry (bounded) that calls `tryNavigatePendingChannel()` until the navigator becomes ready.

## Risks / Trade-offs

- If multiple notification taps happen before the handler is registered, only the most recently queued opened message will be handled (last-write-wins). This mirrors current behavior expectations (we don’t support multiple queued navigations).
- If a pending navigation is stored and the navigator readiness event is missed, navigation may stall. Mitigation: schedule a bounded retry when setting pending navigation in `rootRef`.

