## Context

Channel detail uses a layered unread display pipeline when opened from a push notification:

1. `routePushChannelId` fetches a fresh channels list, reads `channel.unreadCount`, and passes it as `listUnreadCount` route param.
2. The controller merges this hint into the channel object via `mergeRouteUnreadHint` while `routeUnreadHintEnabled = true`.
3. `effectiveUnreadTotal` is computed from the merged channel + loaded reviews via `reconcileCanonicalUnreadCount`.
4. A baseline effect reconciles `unreadDisplayCount` whenever the baseline signature changes.
5. An iOS-only notification-entry guard (`entryUnreadGuardActive`) delays dropping the display count to zero until state stabilizes.
6. The guard is released by `shouldReleaseNotificationUnreadGuard` once baseline, emissions, and canonical stability criteria pass.

Four bugs cause visible flicker across this pipeline, documented below.

## Goals / Non-Goals

**Goals:**
- Extend the notification-entry guard to Android so it suppresses premature unread UI on both platforms.
- Delay disabling the route hint until the underlying cache value has caught up, so hint removal never causes a visible count drop.
- Replace the consecutive-zero-sample accumulation with a mechanism that can release the guard even when the baseline signature does not change a second time.
- Gate `showScrollFab` (and its derived badge label) by `entryUnreadGuardActive` so the FAB badge doesn't flash before stabilization.

**Non-Goals:**
- Changing unread counting, reconciliation math, or seen-marking logic.
- Changing Android unread behavior outside the notification-entry window.
- Modifying push routing or the channels fetch in `routePushChannelId`.

## Decisions

### 1. Make the notification-entry guard platform-agnostic

**Decision:** Rename `shouldUseIosNotificationUnreadGuard` → `shouldUseNotificationEntryGuard` and remove the platform check. The guard activates for `entrySource === 'notification' | 'deep-link'` on both iOS and Android.

**Rationale:** The guard's purpose — hold unread UI until state is stable — is identical on both platforms. The only reason it was iOS-only was the historical context of the original iOS-specific regression. Android suffers the same intermediate-state flash with no mitigation at all.

**Alternative considered:** Keep iOS-only guard, add a separate Android debounce. Rejected because it doubles the mechanism surface and creates inconsistent behaviour across platforms.

---

### 2. Delay route-hint disable until cache has caught up

**Decision:** Keep `routeUnreadHintEnabled = true` until `channelFromList.unreadCount >= listUnreadCount`, i.e. until the cache value is at least as large as the hint. Only then call `setRouteUnreadHintEnabled(false)`.

**Current behaviour:** `routeUnreadHintEnabled` is set to `false` on the very first baseline initialization (`hasChannel && !unreadBadgeInitializedRef.current`), regardless of whether the hint was actually inflating the count above a stale cache value. If the cache was behind the hint, disabling the hint causes an immediate drop in `channel.unreadCount` → `effectiveUnreadTotal` → `unreadDisplayCount`.

**New behaviour:** The baseline effect still marks `unreadBadgeInitializedRef.current = true` on first init (needed for other logic). But `setRouteUnreadHintEnabled(false)` is only called when `channelFromList?.unreadCount` is already `>= listUnreadCount` (hint is a no-op), OR when `listUnreadCount` is absent/zero (no hint was passed). When the hint is still actively padding the count, `routeUnreadHintEnabled` stays `true` until the cache catches up (detected in a separate effect) or until seen progress makes the hint irrelevant.

**Alternative considered:** Keep current disable timing but protect the drop with the guard. Rejected because the guard already exists for zero-to-N transitions; using it to mask a self-inflicted hint-disable drop adds hidden coupling.

---

### 3. Replace consecutive-zero-sample accumulation with a guard-release trigger on `effectiveUnreadTotal` stabilization

**Decision:** Drop the `notificationEntryZeroSamplesRef` counter as the sole release trigger. Instead, release the guard when `effectiveUnreadTotal` is confirmed stable at zero after data is fully loaded: `hasChannel && hasReviewsData && unreadBaselineInitialized && hasUnreadEmission && effectiveUnreadTotal === 0 && channelFromList !== null`.

The last condition (`channelFromList !== null`) ensures the guard does not release while the channel is still provisional (i.e., the channels cache has not yet returned the real row). A provisional channel with cursor `(0, 0)` and server `unreadCount = listUnreadCount` can produce `effectiveUnreadTotal > 0` that collapses to 0 once the real row arrives — that collapse should still be guarded.

**Current behaviour:** The guard releases only after `consecutiveZeroSamples >= 2`, which requires the baseline signature to change twice while `effectiveUnreadTotal = 0`. If the baseline stabilizes at 0 without a second signature change (no reviews refetch, no cache update), the second sample never fires and the guard is stuck active.

**Alternative considered:** Add a short timeout (e.g. 400 ms) to release the guard if it hasn't already released. Rejected because it introduces a timing dependency and would cause a flash after the timeout on devices where state settles faster.

---

### 4. Gate `showScrollFab` by `entryUnreadGuardActive`

**Decision:** Change `showScrollFab` computation to `(!entryUnreadGuardActive && unreadDisplayCount > 0) || !atNewestListEdge`. This means the FAB only shows its badge — and only appears at all based on unread count — after the guard releases.

The FAB should still appear when `!atNewestListEdge` (the user has scrolled away from the newest position), because in that case it serves as a scroll-to-latest affordance regardless of unread state.

**Current behaviour:** `showScrollFab = unreadDisplayCount > 0 || !atNewestListEdge` — the FAB appears the instant `unreadDisplayCount` is set, even during guard. On Android (no guard before this fix), this means the badge label flashes on screen.

**Alternative considered:** Keep `showScrollFab` ungated, only gate `fabLabel`. Rejected because the FAB button itself becoming visible and invisible in quick succession is also jarring, even without a number label.

## Risks / Trade-offs

- [Risk] Guard staying active too long if `channelFromList` never arrives (channel permanently missing from list). → Mitigation: the guard release condition explicitly requires `channelFromList !== null`, but also requires `hasReviewsData`. If the channel fetch fails permanently, the screen would show loading/error state anyway. Add a focus-session timeout ref (e.g. `entryGuardMaxAgeRef`) as a safety valve: if the guard has been active for more than N seconds after `hasReviewsData` is true, force-release regardless.

- [Risk] `routeUnreadHintEnabled` staying true for too long if the channels cache never updates to match the hint. → Mitigation: also disable the hint when `notificationEntrySeenProgressRef.current = true` (user has seen/consumed any unread row), since at that point the hint value is already being overridden by live consumption anyway.

- [Risk] Extending the guard to Android may delay the FAB / badge appearing on valid unread open on Android. → Mitigation: the guard releases as soon as `effectiveUnreadTotal > 0` and `unreadDisplayCountRef.current === effectiveUnreadTotal`, which happens in the same render cycle as the first stable unread emission. No visible delay for real unread.
