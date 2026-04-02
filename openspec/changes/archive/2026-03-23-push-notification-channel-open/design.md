# Design: Push notification press → open channel

## Context

- **Backend (Go):** Channel-related push notifications send `data` with `account_id`, `device_id`, `channel_id`, `channel_name` (IDs as strings via `strconv.FormatInt`). No change to backend contract is required beyond documenting it; the mobile app will consume these fields.
- **Mobile:** FCM is used; `useFcm` exposes `setNotificationOpenedHandler`. The handler is currently set to a no-op in `FcmEffects`. `onNotificationOpenedApp` and `getInitialNotification` deliver `FirebaseMessagingTypes.RemoteMessage`; payload is in `message.data` (and optionally `message.notification`).
- **Navigation:** Root stack is keyed by auth (`authenticated` / `anonymous`). Authenticated stack includes `Channels`, `ChannelDetail`, `ChannelInfo`. `ChannelDetail` accepts `{ channelId: string, avatarBorderRadius?: number }`. `useChannelDetailController` already supports `channel === null` when the channel is not in the cached list (it uses `initialParams` for avatar and still loads reviews/accounts by `channelId`).
- **Auth:** `authStore.isAuthenticated` is the source of truth after rehydration. Unauthenticated users must not be navigated anywhere when they tap a notification.

## Goals / Non-Goals

**Goals:**

- On notification press (from background or cold start), if the user is authenticated, open the channel screen for the `channel_id` in the notification data.
- Use only `channel_id` from the payload for navigation; do not depend on channel type or the channel being present in the in-memory channel list.
- Ensure unauthorised (unauthenticated) users never navigate from a notification.
- Handle cold start (app not running) and background (app in background) consistently: same auth check, same navigation target.

**Non-Goals:**

- Changing the Go payload shape (only document and consume it).
- Supporting other notification types or deep links in this change.
- Fetching or resolving channel type before navigation (we always navigate to `ChannelDetail` by `channel_id`).

## Decisions

1. **Single navigation target: ChannelDetail by `channel_id`**  
   We always navigate to `ChannelDetail` with `channelId` from `data.channel_id`. We do not branch on channel type (e.g. reporting vs normal) from the notification; the existing screen and controller already handle missing/in-list channel and different data loading.

2. **Auth guard before any navigation**  
   Notification opened handler (and any deferred “pending” handler) MUST check `authStore.isAuthenticated`. If not authenticated, do not navigate and do not store a pending navigation. No exception for “maybe they will log in” in this flow.

3. **Where to run the handler and how to navigate**  
   Keep the handler registration in app-level code (e.g. same place as `FcmEffects`). Parse `message.data?.channel_id` (string). When authenticated and `channel_id` is present and non-empty, call a small navigation helper that uses `navigationRef`: if `navigationRef.isReady()`, dispatch a `CommonActions.navigate` (or equivalent) to `ChannelDetail` with `{ channelId }`. This works whether the user was on Channels or another authenticated screen.

4. **Cold start (getInitialNotification)**  
   When the app is opened from a notification, `getInitialNotification` can fire before the navigator or auth state is ready. Strategy: in the opened handler, if we are not authenticated, return without navigating. If we are authenticated but `navigationRef.isReady()` is false, store a single “pending channel id” and subscribe to a one-time “navigator ready” (e.g. `navigationRef.addListener('state')` or run a short retry/interval) and then navigate and clear the pending id. If navigator is already ready, navigate immediately. Alternative: always defer navigation to the next tick or to a short timeout so that the root stack has mounted; then check auth + isReady and navigate. We will use a minimal “pending + navigate when ready” approach so cold start works without race.

5. **Payload shape and parsing**  
   Rely on `message.data` (FCM data payload). Keys: `channel_id` (required for navigation), optionally `account_id`, `device_id`, `channel_name` for future use or logging. Do not require `channel_name` for navigation. Validate `channel_id` as a non-empty string; if missing or invalid, do not navigate.

## Risks / Trade-offs

- **Race on cold start:** Notification opened can fire before auth rehydration or navigator mount. Mitigation: only navigate when `isAuthenticated` and when `navigationRef.isReady()`; use a small pending state and one-time listener to run navigation when the navigator becomes ready.
- **Channel not in list / unknown type:** User may see a loading or “channel not found” state. Mitigation: existing `ChannelDetail` and controller already support `channel === null` and load by id; we do not add new UI in this change beyond ensuring we don’t crash and we open the correct screen.
- **Multiple rapid taps:** Only the first notification press is guaranteed to be handled; we do not queue multiple channel ids. Acceptable for this change.

## Migration Plan

- No backend migration; backend already sends the documented fields.
- Mobile: add the notification-opened handler and the small navigation + pending logic behind a single feature path. No feature flag required unless desired for rollout.
- Rollback: remove or no-op the handler and pending logic and redeploy.

## Open Questions

- None for initial implementation. Optional follow-up: surface `channel_name` in UI when channel is not in list (e.g. title or subtitle) if backend keeps sending it.
