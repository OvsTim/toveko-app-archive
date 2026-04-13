## Context

Unread state currently updates from multiple asynchronous sources: initial channel-detail load, notification-driven navigation, local seen marking, and subsequent list synchronization. On iOS notification-open scenarios, these sources can resolve in different orders, allowing a transient unread-badge render before final state settles. On Android, unread progression inside detail can succeed but the channel-list badge may stay stale after navigating back, and only converges after re-entering detail and pressing scroll-to-latest.

The change spans channel detail and channel list behavior and must keep UI state consistent without introducing extra visible loading or regressions in existing read/unread flows.

## Goals / Non-Goals

**Goals:**
- Make unread-badge visibility deterministic on iOS when entering channel detail from notifications.
- Guarantee unread counter finalization when only 1-2 unread reviews remain, without requiring user refresh.
- Keep channel detail and channel list unread state synchronized after notification-open and mark-as-seen operations, including Android back-navigation from detail.
- Preserve current API contracts and avoid backend changes.

**Non-Goals:**
- Redesigning unread UX or changing visual style of badges/counters.
- Replacing existing navigation architecture or push payload format.
- Introducing new persistence/storage mechanisms for unread state.

## Decisions

1. Introduce an iOS-scoped short-lived "notification-entry reconciliation" guard in channel detail unread lifecycle.
   - Rationale: Badge flicker is caused by rendering intermediate state before all required unread inputs are reconciled.
   - Approach: During notification-open entry on iOS, defer badge visibility to a reconciled derived state that waits for both initial review payload and seen/unread resolution signals.
   - Alternative considered: Global delay/timer before showing badge. Rejected because it is non-deterministic and can hide real unread state.

2. Add explicit low-tail unread finalization sync when remaining unread count reaches a small threshold.
   - Rationale: Last 1-2 unread items are prone to race conditions between local updates and server-authoritative count.
   - Approach: Trigger one targeted refresh/reconciliation pass after local seen updates if unread count transitions into the low-tail window (<=2), then commit final authoritative counter.
   - Alternative considered: Always refetch after each seen event. Rejected due to unnecessary network churn and UI noise.

3. Centralize unread derivation rules shared between detail and list update paths.
   - Rationale: Divergent derivation logic increases mismatch risk after notification-driven flows.
   - Approach: Reuse one normalization/finalization policy for state transitions so both views consume the same post-reconciliation unread outcome.
   - Alternative considered: Keep per-screen logic and patch edge cases individually. Rejected as fragile and hard to maintain.

4. Commit finalized unread state to channel-list badge state on detail-exit transitions (including Android hardware/back gesture path).
   - Rationale: Android currently leaves a stale list badge until an extra in-detail scroll-to-latest action occurs.
   - Approach: On detail exit, publish finalized unread state from the detail controller to canonical list state immediately, independent of scroll-to-latest button usage.
   - Alternative considered: Keep synchronization coupled to scroll-to-latest only. Rejected because it creates hidden user-action dependency.

5. Keep behavior observable via tests around platform-specific notification-open, low-tail transitions, and detail-exit synchronization.
   - Rationale: Both issues are timing-sensitive and can regress silently.
   - Approach: Extend controller-level tests to cover no-flicker badge behavior and automatic reset at 1-2 unread tail.

## Risks / Trade-offs

- [Risk] Reconciliation guard could delay legitimate badge display in slow network conditions.
  -> Mitigation: Scope guard only to notification-open flow and release immediately on first complete reconciliation signal.

- [Risk] Additional low-tail sync may increase requests for highly active channels.
  -> Mitigation: Trigger only when crossing threshold into <=2 unread and deduplicate in-flight finalization requests.

- [Risk] Shared derivation logic might affect existing non-notification flows.
  -> Mitigation: Keep compatibility tests for standard channel open/read paths and gate behavior by platform/entry context where needed.

## Migration Plan

1. Implement iOS notification-entry reconciliation guard and low-tail finalization in channel detail controller lifecycle.
2. Align channel list unread update consumption with finalized detail-state transitions, including detail-exit synchronization on Android.
3. Expand automated tests for iOS notification entry, Android return-to-list consistency, and low-tail unread completion scenarios.
4. Validate manually on iOS and Android using push-open channel flow, detail back-navigation, and unread-tail progression.
5. Rollback strategy: disable reconciliation/finalization path behind a local feature toggle or revert the isolated controller changes if regressions appear.

## Open Questions

- Should the low-tail threshold remain fixed at `<=2`, or be configurable for future tuning?
- Is a lightweight telemetry marker needed to measure frequency of notification-entry reconciliation and low-tail finalization events?
