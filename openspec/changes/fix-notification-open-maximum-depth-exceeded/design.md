## Context

Recent unread lifecycle updates added multiple cache synchronization points in the channel detail controller. During notification entry, these writes can interact with derived unread state and repeatedly trigger re-renders if cache writes are not strictly idempotent.

## Goals / Non-Goals

**Goals:**
- Prevent recursive update loops when opening channel detail from notifications.
- Preserve intended unread reconciliation behavior introduced by recent changes.
- Make cache patching logic no-op when target values are already synchronized.

**Non-Goals:**
- Redesign unread lifecycle architecture.
- Change server unread semantics or API payloads.

## Decisions

- Introduce idempotent channel-list cache patching for unread updates.
  - Rationale: returning previous cache references when values are unchanged avoids unnecessary query notifications and re-render chains.
  - Alternative considered: remove one of the synchronization effects entirely. Rejected because it weakens unread consistency guarantees.
- Apply the same idempotent strategy to all controller paths that patch channel unread counts.
  - Rationale: prevents future regressions from another write path reintroducing update churn.

## Risks / Trade-offs

- [Risk] A strict no-op patch may hide expected updates if comparison logic is wrong. -> Mitigation: use explicit numeric normalization and add regression test coverage around unchanged-value writes.
- [Risk] Fix may reduce frequency of cache broadcasts relied on by unrelated UI. -> Mitigation: only suppress writes when resulting unread value is identical.
