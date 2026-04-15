## Context

`ChannelDetailScreen` tracks the inline "unread reviews" banner via two pieces of local state: `initialUnreadScrollTarget` and `initialUnreadReviewId`. Once either is non-null the banner renders (rendered as `showInlineUnreadMarker = initialUnreadReviewId != null`).

The banner lifecycle today has three effects:

1. **Initial anchor** (lines 280–287): fires when `initialUnreadScrollTarget == null && firstUnreadScrollTargetRaw != null` → sets both state values for the first time.
2. **Refetch-end anchor adjustment** (lines 213–278): fires on `reviewsListRefetching` false-edge → decides whether to clear or re-anchor based on `shouldClearUnreadMarkerAfterReviewsRefetch`.
3. **Passive clearing** (lines 206–211):

```typescript
useEffect(() => {
  if (reviewsListRefetching) return;
  if (unreadRowsForScroll.length > 0) return;
  setInitialUnreadScrollTarget(null);
  setInitialUnreadReviewId(null);
}, [reviewsListRefetching, unreadRowsForScroll.length]);
```

`unreadRowsForScroll` is a live `useMemo` from `channel` + `reviews`. Any background cache mutation — `patchChannelUnreadCountInListCache` on Android blur, focus-triggered `refetchAccounts`, or periodic channels list re-renders — can make `collectUnreadRowsForChannel` return an empty array for the current render, which satisfies both guards and clears the banner.

## Goals / Non-Goals

**Goals:**
- Inline unread banner persists across background-only cache updates within a session.
- Banner clearing remains correct for manual pull-to-refresh and scroll-to-newest-edge.
- Minimal diff: one guard expression in one effect, one dependency added.

**Non-Goals:**
- Changing `unreadDisplayCount` (FAB badge) logic — the baseline-signature effect already has the `allConsumedRef` bounce guard and `holdPositiveUnread` for notification-entry; revisit separately if still needed.
- Altering `shouldClearUnreadMarkerAfterReviewsRefetch` or any lifecycle in `unreadBadgeLifecycle.ts`.
- Rewriting the unread state machine.

## Decisions

### Decision: guard the passive clearing effect with `initialUnreadReviewId !== null`

Add one early-return to effect 3:

```typescript
useEffect(() => {
  if (reviewsListRefetching) return;
  if (unreadRowsForScroll.length > 0) return;
  if (initialUnreadReviewId !== null) return; // ← new guard
  setInitialUnreadScrollTarget(null);
  setInitialUnreadReviewId(null);
}, [reviewsListRefetching, unreadRowsForScroll.length, initialUnreadReviewId]);
```

After the banner is first anchored (`initialUnreadReviewId` becomes non-null), this effect becomes a no-op. All subsequent clearing goes through effect 2 (refetch-end path) or through `finalizeUnreadAtNewestEdge` (scroll-to-bottom path), both of which explicitly set `initialUnreadReviewId` to null themselves.

**Why not a separate ref (`unreadMarkerAnchoredOnceRef`)?**
The state value `initialUnreadReviewId` already encodes the "is anchored" condition. A parallel ref would be redundant and could diverge.

**Why not remove effect 3 entirely?**
Effect 3 handles the pre-anchor window: the channel opens with no unread rows from the first data load (clean channel). Without it, the scroll-target state would stay at its initial `null` value, which is the same as removing it — so the effect is a no-op for clean channels anyway. The guard makes it explicit: only run before first anchor.

**Why not move clearing into effect 2?**
Effect 2 is gated on `wasRefetching && !reviewsListRefetching`. Background updates do not pass through `reviewsListRefetching`, so effect 2 never fires for them — making it the right owner of refetch-driven clearing already. Effect 3 should cover only the pre-anchor initialization window.

### Decision: add `initialUnreadReviewId` to the effect's dependency array

The new guard reads `initialUnreadReviewId`; React requires it in deps. Adding it causes the effect to re-evaluate when the state changes, which is exactly when the guard semantics need re-checking. No infinite loop risk: the only writes inside the effect set values to `null`, and the guard exits when the value is non-null.

## Risks / Trade-offs

- **No-unread channel on open**: If the channel genuinely has zero unread rows from the first load, effect 3 still fires because `initialUnreadReviewId` is still `null`. No regression — the effect writes `null` → `null`, which is a no-op.
- **Stale banner if server silently marks seen externally**: If the server side records the channel as fully-seen without a user action in the app, the banner stays until the user refreshes or scrolls to newest. This is the intended behavior per spec — banner only resets on user action.
- **Effect ordering**: Effect 2 and effect 3 both listen to `reviewsListRefetching`. On a manual refresh completing with zero unread, effect 2 runs first and sets `initialUnreadReviewId` to `null`; effect 3 then runs and sees `initialUnreadReviewId === null`, so proceeds to set null → null (no-op). Correct outcome.
