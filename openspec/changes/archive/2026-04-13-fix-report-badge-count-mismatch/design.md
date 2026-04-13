## Context

Unread review count currently appears in at least two independently updated surfaces: channel list badge and channel detail unread section. The bug report shows a user-visible mismatch (`1` in list, `2` in detail), which implies that one or more layers (API payload mapping, cache patching after seen, pagination merge, or screen-level derivation) are not using the same count semantics.

The change spans multiple modules: API normalization, shared state/cache, and two screens. Without a single consistency contract, local optimizations (batched seen updates, optimistic cache patches, selective refetch) can diverge counts over time.

## Goals / Non-Goals

**Goals:**
- Define one canonical unread-count source and reconciliation policy used by both list and detail.
- Guarantee deterministic count transitions for key events: open channel, consume unread, seen success/failure, pull-to-refresh, pagination append, push update.
- Add diagnostics that make the mismatch root cause traceable in development.
- Add test scenarios covering list/detail consistency and edge cases.

**Non-Goals:**
- Redesign channel list or detail UI.
- Change API contracts unless backend inconsistency is confirmed and separately scoped.
- Rework unrelated review sorting, grouping, or date-separator behavior.

## Decisions

### Decision 1: Introduce a shared unread-count reconciliation utility

Both channel list and channel detail will read count state through a shared utility that accepts:
- server-provided unread metadata from list payload,
- unread rows derived from detail payload,
- local seen-progress deltas pending/confirmed by network.

The utility returns canonical values plus provenance (`server`, `derived`, `reconciled`) for diagnostics.

**Why:** avoids ad-hoc count math in separate hooks/controllers.

**Alternative considered:** keep current per-screen derivation and add more refetches. Rejected because it hides race conditions and increases network noise.

### Decision 2: Prefer monotonic local decrement with server reconciliation on refresh points

After unread consumption starts, local UI count decreases monotonically by consumed reviews. At defined synchronization points (successful refetch, channel reopen, manual refresh), server state can correct drift through reconciliation rules.

**Why:** preserves stable UX and prevents jumps caused by transport batching.

**Alternative considered:** hard reset to server count after every seen POST. Rejected because it causes flicker and race-sensitive jumps.

### Decision 3: Add mismatch diagnostics in development builds

When list badge count and detail-derived count disagree beyond allowed transient states, emit structured debug logs with channel id, list count, detail count, pending seen deltas, and last synchronization event.

**Why:** supports root-cause investigation and regression triage.

**Alternative considered:** no diagnostics, rely on manual reproduction. Rejected due to low reproducibility of timing issues.

## Risks / Trade-offs

- **Risk:** Over-reconciliation may mask backend inconsistencies. → **Mitigation:** log provenance and raw values before normalization.
- **Risk:** Shared utility can become tightly coupled to current API model. → **Mitigation:** keep pure inputs/outputs and adapter functions at API boundaries.
- **Risk:** Extra checks may add render overhead in long lists. → **Mitigation:** run expensive consistency checks only in development/debug mode.
- **Risk:** Existing tests may not model pagination + seen race conditions. → **Mitigation:** add targeted integration tests for merge timing and screen transitions.
