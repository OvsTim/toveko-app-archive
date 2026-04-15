## 1. Lifecycle helpers — unreadBadgeLifecycle.ts

- [x] 1.1 Rename `shouldUseIosNotificationUnreadGuard` → `shouldUseNotificationEntryGuard`, remove the platform check, keep the entrySource check (`notification` | `deep-link`).
- [x] 1.2 Update `shouldReleaseNotificationUnreadGuard` to accept a `channelIsConfirmed` boolean (true when `channelFromList !== null`, i.e. not provisional). Replace `canonicalEntryStabilized` with logic that releases when `effectiveUnreadTotal > 0 && displayMatchesEffective`, OR when `effectiveUnreadTotal === 0 && channelIsConfirmed`.
- [x] 1.3 Remove `canDowngradeNotificationEntryUnreadToZero` if it is only used by the old consecutive-zero-sample path. (Check usages first — keep if used elsewhere.)
- [x] 1.4 Add unit tests for the renamed `shouldUseNotificationEntryGuard` covering both platforms.
- [x] 1.5 Add unit tests for the updated `shouldReleaseNotificationUnreadGuard` covering: positive stable release, zero-with-confirmed-channel release, zero-with-provisional-channel no-release.

## 2. Controller — useChannelDetailController.ts

- [x] 2.1 Replace `shouldUseIosNotificationUnreadGuard` call with `shouldUseNotificationEntryGuard` (drop `platform` arg).
- [x] 2.2 Fix route hint disable timing: in the baseline effect, do NOT call `setRouteUnreadHintEnabled(false)` unconditionally on first init. Instead, call it only when `(listUnreadCount == null || listUnreadCount <= 0) || (channelFromList != null && channelFromList.unreadCount >= listUnreadCount)`. Add a separate effect that watches `channelFromList?.unreadCount` and disables the hint once the cache catches up, OR when `notificationEntrySeenProgressRef.current` is true.
- [x] 2.3 Update the guard-release effect to pass `channelIsConfirmed: channelFromList !== null` to `shouldReleaseNotificationUnreadGuard`. Remove any logic that increments `notificationEntryZeroSamplesRef` inside the baseline effect (or leave the ref but stop using it as the sole release gate).
- [x] 2.4 Remove `notificationEntryZeroSamplesRef` and its increment logic if it is no longer needed after 2.3. Verify no other path depends on it.
- [x] 2.5 Update `shouldHoldPositiveUnreadDuringNotificationEntry` call site: the `canDowngradeToZero` arg was fed from `consecutiveZeroSamples`. Replace with `channelFromList !== null` (confirmed channel = safe to downgrade) so the hold is lifted as soon as the real channel row arrives.

## 3. Screen — ChannelDetailScreen.tsx

- [x] 3.1 Change `showScrollFab` to `(!entryUnreadGuardActive && unreadDisplayCount > 0) || !atNewestListEdge`. This requires `entryUnreadGuardActive` to be returned from the controller and destructured in the screen.
- [x] 3.2 Expose `entryUnreadGuardActive` from `useChannelDetailController` return value (add to `ChannelDetailController` interface and return object).

## 4. Validation

- [x] 4.1 Run existing ChannelDetail unread lifecycle unit tests; fix any failures caused by the renamed/updated helpers.
- [x] 4.2 Manually verify on iOS simulator: open channel with unread from push — counter and FAB badge appear once, stably, without flash.
- [x] 4.3 Manually verify on Android emulator: open channel with unread from push — counter and FAB badge appear once, stably, without flash.
- [x] 4.4 Manually verify: open channel with zero actual unread from push (server already read) — no counter/badge appears at all on either platform.

## 5. Post-fix: manual-scroll bounce

- [x] 5.1 Add `allConsumedRef` to `useChannelDetailController` and set it in `finalizeUnreadAtNewestEdge` and in `markUnreadRowConsumed` when the last review is consumed (nextUnread === 0).
- [x] 5.2 In the baseline effect, capture a snapshot of `consumedUnreadIdsRef` before clearing it when `allConsumedRef` is active. Use the snapshot inside `setUnreadDisplayCount` to suppress the stale bounce: if the current `unreadIdsRef` contains no IDs outside the snapshot (no genuinely new unread reviews), return 0 instead of the stale `effectiveUnreadTotal`.
- [x] 5.3 Reset `allConsumedRef` in `useFocusEffect` and the `channelId` cleanup effect so the guard does not carry over to new sessions.
