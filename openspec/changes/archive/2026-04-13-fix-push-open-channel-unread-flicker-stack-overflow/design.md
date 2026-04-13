## Context

Recent unread-counter changes improved list/detail consistency but introduced multiple synchronization points during Channel Detail entry. In push-open paths with several unread reviews, unread reconciliation, channels-cache patching, and `navigation.setOptions` updates can interact in a feedback loop before entry state settles.

The failure is intermittent because entry behavior differs between:
- cache-hit (channel metadata already present in channels cache), and
- cache-miss (channel metadata materializes after detail fetch/query updates).

Both paths must converge to one canonical unread state without flicker and without recursive updates.

## Goals / Non-Goals

**Goals:**
- Prevent unread badge flicker when entering from push/deep link with multiple unread reviews.
- Prevent `Maximum update depth exceeded` in both cache-hit and cache-miss entry paths.
- Keep unread count synchronization deterministic between channel detail and channel list.
- Preserve existing low-tail finalization and seen batching behavior.

**Non-Goals:**
- Redesign the full unread architecture.
- Change backend seen/unread semantics or endpoints.
- Introduce new product-visible unread rules outside entry stabilization.

## Decisions

- Use entry-scoped idempotent reconciliation writes.
  - For every unread synchronization write, return previous cache reference when computed values are unchanged.
  - Rationale: no-op writes break render notification cascades and prevent loop amplification.
  - Alternative considered: disable one reconciliation stage. Rejected because it can reintroduce list/detail divergence.

- Separate entry stabilization from normal runtime progression.
  - Maintain an explicit short-lived entry phase for push/deep-link routing, then release it once canonical unread state is finalized.
  - Rationale: isolates transient merge logic so normal runtime updates do not repeatedly re-enter entry behavior.
  - Alternative considered: rely on source heuristics only. Rejected due to unstable behavior across cache-hit/cache-miss.

- Narrow header synchronization dependencies to stable primitives.
  - Avoid using full `channel` object identity as a trigger for `setOptions`; derive dependencies from concrete header fields.
  - Rationale: channel object recreation during reconciliation should not retrigger header updates.
  - Alternative considered: leave dependencies unchanged and only harden cache writes. Rejected because header loops can still occur independently.

- Add dedicated regression coverage for both cache states.
  - Explicitly test notification entry when channel is already cached and when it is absent at entry time.
  - Rationale: this bug class depends on data-availability timing, so one path is insufficient.

## Risks / Trade-offs

- [Risk] Over-aggressive no-op checks could suppress legitimate updates. -> Mitigation: compare normalized unread and seen fields only, with targeted tests for changed-value writes.
- [Risk] Entry-phase guard may persist longer than intended in edge flows. -> Mitigation: explicit release conditions and tests asserting guard teardown.
- [Risk] Header dependency narrowing may miss intended refresh cases. -> Mitigation: include coverage for name/avatar/participants header updates after entry stabilization.
