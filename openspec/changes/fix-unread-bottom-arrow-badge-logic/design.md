## Context

The Channel Detail screen already defines unread behavior for the floating scroll-to-latest control, but recent suppression logic causes the numeric badge to stay hidden in cases where unread reviews still exist. The issue spans visibility gating, decrement progression, and reset/re-sync triggers, so it needs a single coherent state model instead of independent hide flags.

## Goals / Non-Goals

**Goals:**
- Define a deterministic unread badge lifecycle for the floating down-arrow control: appear, decrement, and clear.
- Preserve monotonic decrement behavior while users consume unread reviews.
- Prevent accidental permanent suppression caused by local flags when effective unread state is still positive.
- Keep existing server contracts (`unreadCount`, seen cursor, seen endpoint) unchanged.

**Non-Goals:**
- Redesigning UI visuals of the floating control or unread banner.
- Introducing new backend fields or API endpoints.
- Changing unrelated Channel Detail pagination, sorting, or review row presentation behavior.

## Decisions

1. Use a single derived `effectiveUnreadTotal` baseline and a separate `displayUnreadCount` with explicit transition rules.
   - Why: This avoids hidden coupling between server unread data and local consumed tracking.
   - Alternative considered: Recompute directly from viewability each frame. Rejected because it is unstable across refetch and virtualization churn.

2. Gate badge visibility by two conditions only: control is visible (not at newest edge) and `displayUnreadCount > 0`.
   - Why: Prevents over-suppression by additional sticky local hide flags that are not tied to unread truth.
   - Alternative considered: Keep dismissal-style flags from banner behavior for the FAB badge. Rejected because banner dismissal semantics do not map to numeric badge semantics.

3. Restrict reset/re-sync to semantic baseline changes (`channelId`, server cursor, server unread/effective unread total), not array identity changes from refetch.
   - Why: Refetch should not resurrect or suppress badge incorrectly when unread state is unchanged.
   - Alternative considered: Reset on every successful reviews fetch. Rejected due to regressions where digits reappear/disappear unexpectedly.

4. Keep decrement monotonic and bounded (`0 <= displayUnreadCount <= effectiveUnreadTotal`) and only allow increase on baseline re-sync.
   - Why: Eliminates flicker and negative/phantom count transitions.
   - Alternative considered: Allow opportunistic increases from transient visibility recalculation. Rejected because it violates user expectation for consumption flow.

## Risks / Trade-offs

- [Risk] Tightening lifecycle rules could expose existing edge-case bugs in first-unread targeting. -> Mitigation: validate with scenarios covering initial open, scroll-away, return, and refetch with unchanged server cursor.
- [Risk] Android/iOS scroll metric differences can affect decrement timing. -> Mitigation: keep platform-agnostic newest-edge contract and test both platforms with large and small unread batches.
- [Trade-off] More explicit state transitions increase controller complexity. -> Mitigation: keep transitions centralized in controller hook and document invariants in tests.

## Migration Plan

- Update spec requirements first (this change) and implement controller/UI logic to match.
- Validate via manual scenarios and existing Channel Detail tests.
- Rollback path: revert controller badge-lifecycle logic to prior stable commit if new regressions appear.

## Open Questions

- None at spec level; implementation can proceed with current API and UI contracts.
