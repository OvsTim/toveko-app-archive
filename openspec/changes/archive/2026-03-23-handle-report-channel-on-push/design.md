# Design: Handle report channel on push

## Context

Today, when the user opens a push notification, `FcmEffects` in App.tsx parses `channel_id` from `message.data` and calls `navigateToChannelFromNotification(channelId)`, which either navigates to ChannelDetail or stores the id as pending until the navigator is ready. There is no check of channel type. Channels are loaded via React Query (`useChannelsList`); each channel has `channelType` (1 = simple/review, 2 = multi/review, 3 = reporting). We need to route only review channels to ChannelDetail and handle reporting channels separately (placeholder for now).

## Goals / Non-Goals

**Goals:**

- Resolve push channel id against the channels list and route by `channelType`: review (1 or 2) → navigate to ChannelDetail; reporting (3) → log only.
- If the id is not in the current list, refetch channels; after fresh data, if id is present then route by type; if still absent, do nothing.
- Preserve existing “pending channel” behavior when navigator is not ready (apply the same routing logic when we eventually consume the pending id).

**Non-Goals:**

- Building the reporting screen or navigating to it; no new routes in this change.
- Changing push payload format or backend behavior.

## Decisions

1. **Where to run routing logic**  
   Keep the handler in `FcmEffects` (App.tsx). Implement a small helper (e.g. in navigation or a dedicated util) that takes `channelId`, gets channels from the React Query client (e.g. `queryClient.getQueryData(keys.channels())`), and optionally triggers `queryClient.refetchQueries({ queryKey: keys.channels() })` when the id is missing. The helper returns or executes the correct action (navigate vs log).  
   *Rationale:* FcmEffects already has the push callback; moving only the “resolve and route” logic into a helper keeps App.tsx readable and makes the behavior testable. Using the query client allows access to cached channels and refetch without requiring a component that calls `useChannelsList`.

2. **How to navigate from outside components**  
   Keep using the existing `navigateToChannelFromNotification` (and the same pattern for pending) so navigation still goes through `navigationRef` / rootRef. The new helper will call that for review channels and `console.log` for reporting channels.  
   *Alternative:* Centralize all “open channel from push” in rootRef (e.g. `handlePushChannelId(channelId)` that does resolve + route). That would require passing the query client (or a getChannels + refetch API) into rootRef; doable but couples navigation to data fetching. Current choice keeps “get channels and decide” in one place and reuses existing navigation entry points.

3. **Pending channel id**  
   When the app opens from a push and the navigator is not ready, we currently set `pendingChannelIdFromNotification` and later run `tryNavigatePendingChannel()`, which navigates to ChannelDetail. We will change this so that when we consume the pending id we run the same “resolve with channels + route by type” logic (refetch if id not in list, then navigate or log). So the pending path uses the same helper as the direct open path.  
   *Rationale:* Ensures reporting-channel pushes don’t navigate to ChannelDetail even when they’re pending.

4. **Refetch only when id missing**  
   Call refetch only when the push channel id is not in the current cached list. If it is present, use cached data and route immediately.  
   *Rationale:* Matches proposal: avoid unnecessary request when we already have the channel; refetch when we might have stale or empty cache.

## Risks / Trade-offs

- **Refetch delay:** If we have to refetch, the user may see a short delay before navigation or no-op. Acceptable; we only refetch when we don’t have the channel in cache.
- **Stale cache after refetch:** If the server still doesn’t return that channel (e.g. removed or wrong account), we do nothing. No retry or error toast in scope.
- **Race with navigator ready:** For pending id, we run routing (which may refetch) in `onReady`. If refetch is slow, navigation happens after data arrives. No change from current “pending then navigate” behavior; we just add the type check and optional refetch.

## Migration Plan

- No backend or API change. Deploy app with updated FCM handler and pending handling; no rollback beyond reverting the client change.

## Open Questions

- None for this change. Reporting screen and “navigate to reporting channel” will be a separate change.
