## Context

`ChannelInfo` already has a short-list fallback that allows header collapse even when native scroll range is limited. On iOS, enabling vertical bounce for these short lists causes offset rebounds to top, which can immediately undo a just-applied collapse and produce visible jitter.

## Goals / Non-Goals

**Goals:**
- Remove collapse/expand flicker for very short lists on iOS.
- Keep the existing short-list touch-driven collapse/expand behavior.
- Keep behavior aligned between Participants and Places tabs.

**Non-Goals:**
- Rewriting the shared scroll hook or header interpolation pipeline.
- Changing collapse ranges, lock thresholds, or header visual design.

## Decisions

- Detect the existing `isVeryShortList` state in each tab and disable native bounce/overscroll only in that mode.
- Keep bounce/overscroll enabled for normal lists to preserve expected inertial behavior.
- Reuse current touch fallback (`onTouchStart`/`onTouchMove`) for short lists instead of adding new gesture infrastructure.

Alternative considered:
- Modifying shared hook timing and reset logic in `useChannelInfoListScroll`. Rejected for this fix because it increases risk in cross-platform scroll state and is unnecessary for the reported symptom.

## Risks / Trade-offs

- [Risk] Slightly different feel for short-list pull gestures because native bounce is disabled.  
  → Mitigation: touch fallback remains active and still supports intentional collapse/expand gestures.
- [Risk] Behavior divergence between short and non-short lists.  
  → Mitigation: scope is explicit and tied to `isVeryShortList`, with same rule in both tabs.
