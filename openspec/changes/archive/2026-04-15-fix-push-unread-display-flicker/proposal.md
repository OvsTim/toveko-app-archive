## Why

Opening a channel from a push notification produces a brief but visible flash of the unread counter (FAB badge) and the inline unread marker ("Непросмотренные отзывы") on both platforms. The root cause is a multi-part problem in how the notification-entry unread guard is applied, when the route hint is disabled, and how the consecutive-zero-sample mechanism accumulates — all of which let intermediate incorrect unread state reach the UI before it has stabilized.

## What Changes

- Extend the notification-entry unread display guard to Android. The guard currently only activates on iOS (`shouldUseIosNotificationUnreadGuard` explicitly returns `false` for Android). Android sees the flash in full because nothing delays showing the counter/badge/marker until state is stable.
- Fix `routeUnreadHintEnabled` being disabled too eagerly. The hint is currently disabled on the first baseline initialization, even when the hint was actually inflating the count above the stale cache value. Disabling it before the underlying `channelFromList.unreadCount` has caught up causes an immediate drop in `effectiveUnreadTotal` and a visible flash.
- Fix the consecutive-zero-sample guard release mechanism. `notificationEntryZeroSamplesRef` only increments inside the baseline effect, which only runs when the baseline signature changes. If `effectiveUnreadTotal` stabilizes at 0 with no further signature changes, the second sample never fires and the iOS guard stays active indefinitely — leaving the display stuck at a stale positive count.
- Align the `showScrollFab` and `showInlineUnreadMarker` visibility with the entry guard. `showScrollFab` is computed as `unreadDisplayCount > 0 || !atNewestListEdge` without checking `entryUnreadGuardActive`, which means the FAB appears — and on Android the badge number appears — the moment the display count is set, before any stabilization.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `notification-open-unread-badge-stability`: Extend guard to Android, fix route-hint disable timing, fix zero-sample accumulation, and align FAB/inline-marker visibility with the guard so no unread UI reaches the screen before entry state is stable on either platform.

## Impact

- Affected code: `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/ChannelDetailScreen.tsx`, and related unit tests.
- No API contract changes.
- No new dependencies.
