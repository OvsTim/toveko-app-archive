## 1. Navigation helper

- [x] 1.1 Add `navigateToChannelFromNotification(channelId: string)` in navigation (e.g. rootRef or new helper) that navigates to ChannelDetail with `channelId` when `navigationRef.isReady()` and does nothing otherwise
- [x] 1.2 Add support for pending channel id: when navigator is not ready, set pending and navigate once `navigationRef` becomes ready (one-time listener or retry), then clear pending

## 2. Notification opened handler

- [x] 2.1 Parse FCM message data: read `channel_id` from `message.data` (string); treat missing or empty as “no channel”
- [x] 2.2 Implement notification-opened handler: if not authenticated, return without navigating; if authenticated and valid `channel_id`, call navigation helper (or set pending for cold start)
- [x] 2.3 Register the handler in FcmEffects (replace no-op) for both background and initial notification; ensure cold start runs after rehydration so auth is known

## 3. Auth guard

- [x] 3.1 Ensure handler and pending logic never navigate when `!authStore.isAuthenticated`; do not store pending channel id when unauthenticated
