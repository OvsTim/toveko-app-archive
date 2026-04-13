## Context

Channel Detail accepts `listUnreadCount` from navigation params to bridge temporary mismatch between route metadata and channels cache on first entry. Today this hint can remain active too long. After unread is finalized to zero at newest edge, subsequent recalculation may still consume the route hint and re-derive a positive unread baseline, causing counter rebound when the user scrolls back.

## Goals / Non-Goals

**Goals:**
- Keep route unread hint useful for first-hydration only.
- Prevent unread counter rebound after newest-edge finalization in the same visit.
- Preserve existing unread reconciliation and low-tail logic.

**Non-Goals:**
- Rework seen transport batching/throttling.
- Change unread visual design or badge placement.
- Introduce new persistent storage for unread session state.

## Decisions

1. Gate route unread hint with a visit-local flag in Channel Detail controller.
   - Rationale: route hint should bootstrap only the initial unread baseline while cache catches up.
   - Approach: apply `mergeRouteUnreadHint` only while `routeUnreadHintEnabled` is true.
   - Alternative considered: remove route hint entirely. Rejected because first-open hydration regressions can return.

2. Disable route unread hint as soon as semantic baseline initializes.
   - Rationale: once baseline is initialized from real channel/review semantics, route hint becomes stale and dangerous.
   - Approach: in baseline reconcile effect, mark initialization and atomically disable route hint for the visit.
   - Alternative considered: disable only when unread reaches zero. Rejected because stale inflation can still happen earlier.

3. Keep helper-level behavior explicit for testability.
   - Rationale: bug is logic-level; we need deterministic unit tests.
   - Approach: add an `enabled` guard argument to route hint merge helper and assert disabled mode never mutates unread.

## Risks / Trade-offs

- [Risk] Disabling route hint too early could show lower unread until cache updates.
  -> Mitigation: disable only after semantic baseline init, not before.

- [Risk] Additional local state could interact with channel change/focus flows.
  -> Mitigation: reset hint gate on `channelId` change and keep scope visit-local.

## Migration Plan

1. Add route-hint enable/disable gate in Channel Detail controller.
2. Update unread helper function to support explicit enable flag.
3. Add regression tests for disabled hint and no rebound behavior.
4. Run targeted Channel Detail tests.

## Open Questions

- None at the moment.
