## Context

The unread strip in channel detail is derived from multiple async sources: channels list metadata, reviews payload, local consumed state, and notification-entry guard logic. In notification-open flows, these sources can resolve in different orders and trigger a semantic baseline rebuild shortly after first render.

Current behavior can emit this sequence:
1. Initial unread state is positive and strip appears.
2. A follow-up hydration/reconciliation pass recomputes effective unread from a transiently weaker source.
3. Unread display count drops to zero and strip disappears, even though the entry flow has not fully stabilized.

This indicates entry guard release and unread downshift are not strictly tied to an authoritative stabilization checkpoint.

## Goals / Non-Goals

**Goals:**
- Keep unread strip state stable across the full notification-entry hydration window.
- Prevent premature unread downshift caused by transient cache/object churn.
- Keep list/detail synchronization idempotent and loop-safe.
- Add tests for the exact regression sequence reported by users.

**Non-Goals:**
- Redesign unread UX, labels, or visual components.
- Change backend unread semantics or API payload shape.
- Introduce long fixed delays before showing unread UI.

## Decisions

1. Introduce a notification-entry stabilization phase with explicit release criteria.
   - Keep entry mode active until both data readiness and canonical unread confirmation are satisfied.
   - Rationale: guarding only on baseline initialized + first emission is still vulnerable if later hydration emits a weaker transient value.
   - Alternative: timer-based hold. Rejected due to non-determinism across devices/network.

2. Enforce monotonic unread behavior inside notification-entry phase.
   - During entry stabilization, allow unread to stay the same or increase from stronger evidence, but do not allow positive-to-zero drop unless seen cursor progression confirms consumption.
   - Rationale: the reported bug is a destructive downshift after initial visibility.
   - Alternative: always trust newest recomputation. Rejected because transient recalculations are exactly the failure mode.

3. Keep channels-cache patching idempotent and entry-aware.
   - Avoid cache writes when normalized values are unchanged, and avoid publishing weaker unread values to detail during entry stabilization.
   - Rationale: prevents unnecessary render churn and avoids feeding unstable values back into the controller.

4. Compare fix options and implementation paths.
   - Option A (minimal): tighten `shouldReleaseNotificationUnreadGuard` with stronger readiness predicates and add a positive-unread hold.
   - Option B (balanced): add explicit `entryCanonicalUnreadRef` high-water mark and merge policy used by baseline reconcile.
   - Option C (robust): introduce an entry-state reducer (`idle -> stabilizing -> stable`) that owns all notification-entry transitions.
   - Recommended starting point: Option B, because it addresses root symptom without large architectural rewrite and remains testable.

## Risks / Trade-offs

- [Risk] Holding unread too aggressively may delay legitimate zero state.
  -> Mitigation: allow zero only when seen progression or authoritative canonical proof is present.

- [Risk] Extra entry-state logic can increase controller complexity.
  -> Mitigation: isolate rules in `unreadBadgeLifecycle.ts` helpers and keep unit tests focused on pure predicates.

- [Risk] Notification-only gating may diverge from normal list entry behavior.
  -> Mitigation: apply new logic only for `entrySource` notification/deep-link and keep existing list-flow tests intact.

## Migration Plan

1. Add pure lifecycle helpers for entry stabilization and monotonic unread merge policy.
2. Wire helpers into `useChannelDetailController` notification-entry effects.
3. Add regression tests for "visible unread then disappears after hydration" across cache-hit and cache-miss.
4. Validate manually on iOS with real push-open paths and repeated open/close cycles.
5. Rollback path: revert entry stabilization helpers and keep current guard-release logic.

## Open Questions

- Should we treat deep-link entry exactly the same as push notification entry, or keep a separate policy switch?
- Do we need lightweight debug telemetry for entry transitions (`stabilizing -> stable`) to speed up future triage?
