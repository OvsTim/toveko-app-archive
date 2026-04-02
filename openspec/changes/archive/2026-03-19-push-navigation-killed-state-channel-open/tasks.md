## 1. Notification opened queue

- [x] 1.1 Add an internal queue for the “opened notification” message when `openedHandlerRef.current` is not set yet.
- [x] 1.2 Queue the message when handling `getInitialNotification(...)`.
- [x] 1.3 Queue the message when handling `onNotificationOpenedApp(...)` (consistency).

## 2. Queue flush

- [x] 2.1 Flush the queued opened notification immediately when `setNotificationOpenedHandler(cb)` registers a non-null callback.
- [x] 2.2 Clear the queue after flushing so we don’t navigate twice.

## 3. Pending navigation retry

- [x] 3.1 When `rootRef` stores a pending `channelId` because `navigationRef` isn't ready, schedule a short bounded retry calling `tryNavigatePendingChannel()`.
- [x] 3.2 Stop retrying once pending navigation is cleared (or after the retry cap).

## 4. Manual verification notes

- [x] 4.1 Cold start: tap a channel notification from a fully killed app and confirm navigation to `ChannelDetail` using `channel_id`.
- [x] 4.2 Background: tap a channel notification from background and confirm navigation continues to work.

