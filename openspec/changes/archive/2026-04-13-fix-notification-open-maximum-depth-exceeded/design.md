## Context

Recent unread lifecycle updates added multiple cache synchronization points in the channel detail controller. During first entry, route unread hint merging can also produce a fresh `channel` object reference on each render before baseline initialization completes.

`ChannelDetailScreen` calls `navigation.setOptions` inside `useLayoutEffect` and depends on `channel`. If `channel` identity changes every render, `setOptions` is called repeatedly, which can feed back into additional renders and eventually throw `Maximum update depth exceeded` on heavy first-open paths.

## Goals / Non-Goals

**Goals:**
- Prevent recursive update loops when opening channel detail from notifications.
- Prevent recursive update loops on first channel entry with large unread counts, including normal list entry.
- Preserve intended unread reconciliation behavior introduced by recent changes.
- Make cache patching logic no-op when target values are already synchronized.
- Make header option updates resilient to transient channel identity churn during initial unread reconciliation.

**Non-Goals:**
- Redesign unread lifecycle architecture.
- Change server unread semantics or API payloads.

## Decisions

- Introduce idempotent channel-list cache patching for unread updates.
  - Rationale: returning previous cache references when values are unchanged avoids unnecessary query notifications and re-render chains.
  - Alternative considered: remove one of the synchronization effects entirely. Rejected because it weakens unread consistency guarantees.
- Apply the same idempotent strategy to all controller paths that patch channel unread counts.
  - Rationale: prevents future regressions from another write path reintroducing update churn.
- Decouple `navigation.setOptions` dependencies from unstable full-object identity during first-load reconciliation.
  - Rationale: `setOptions` should react only to semantic header fields, not every temporary object recreation.
  - Alternative considered: keep current dependency list and rely only on cache idempotence. Rejected because route-hint merge can still create fresh object references before hint is disabled.

## Risks / Trade-offs

- [Risk] A strict no-op patch may hide expected updates if comparison logic is wrong. -> Mitigation: use explicit numeric normalization and add regression test coverage around unchanged-value writes.
- [Risk] Fix may reduce frequency of cache broadcasts relied on by unrelated UI. -> Mitigation: only suppress writes when resulting unread value is identical.
- [Risk] Narrowing header dependencies could miss intended header refreshes. -> Mitigation: drive dependencies from explicit header fields and keep coverage for participant/avatar/name updates.
