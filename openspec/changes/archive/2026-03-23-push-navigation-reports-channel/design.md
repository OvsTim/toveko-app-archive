# Design: Push navigation to reports channel

## Context

- The app handles push notification presses via `useFcm` (FCM) and registers callbacks in `App.tsx` (`FcmEffects`).
- Push payloads include `data.channel_id` (string). The app uses this to decide what to open.
- Channel records include `channelType`:
  - 1 or 2: review channels (open in `ChannelDetail`)
  - 3: reporting channels (open in `ReportsChannelDetail`)
- A routing helper exists that can resolve a pushed `channel_id` against the cached channels list and refetch when missing, then route by `channelType`.
- Navigation from outside components uses `navigationRef` helpers and supports deferring a single pending navigation until the navigator is ready.

## Goals / Non-Goals

**Goals**

- When the user taps a push notification with a valid `channel_id` and is authenticated:
  - Route to `ChannelDetail` for review channels.
  - Route to `ReportsChannelDetail` for reporting channels.
- If the channel id is not present in the cached channels list, refetch channels once and retry routing.
- Keep cold-start behavior correct: if the navigator is not ready yet, store one pending `channel_id` and route once `NavigationContainer` is ready.

**Non-Goals**

- Changing the backend payload contract (keys remain the same; IDs are strings).
- Adding UI fallback screens or toasts for “channel not found”.
- Supporting additional deep links besides channels.

## Decisions

1. **Resolve channel type before routing**
   Use the channels list (cache first, then a single refetch if needed) to determine `channelType` for the pushed `channel_id`. Routing is a no-op if the id is not present after refetch.

2. **Navigation targets**
   - `channelType` 1 or 2 → `navigateToChannelFromNotification(channelId)`
   - `channelType` 3 → `navigateToReportsChannelFromNotification(channelId)`

3. **Handler placement**
   Keep the push-opened handler registration in `FcmEffects` (app-level), and keep the type-based routing logic in the existing helper used by both:
   - direct notification opened callback
   - pending navigation on navigator ready

4. **Logging**
   Remove the placeholder “reporting → log only” behavior. Any remaining logging should be limited to development diagnostics and must not replace navigation.

## Risks / Trade-offs

- **Refetch latency**: opening from a notification may require a refetch before routing, introducing a short delay. This only happens when the channel isn’t in cache.
- **Missing channel**: if the channel is not returned after refetch (e.g. permissions/account mismatch), the handler does nothing.

## Migration Plan

- Client-only change: update the routing path for reporting channels.
- No backend changes required.
