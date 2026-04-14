## Context

Channel Detail unread entry currently combines first-unread positioning, unread-strip stabilization, and lifecycle guards for notification/deep-link open. Prior specs introduced protections against flicker and index-mount race conditions, but the combined flow can still produce a secondary "cleanup" recalculation that issues an additional scroll after strip visibility transitions. The resulting second pass looks like an unsolicited jump.

Related capabilities already define:
- first-unread entry positioning in `channel-detail-screen`,
- unread lifecycle/seen progression boundaries in `channel-detail-reviews-network-and-seen`,
- notification-entry unread stabilization in `notification-open-unread-badge-stability`.

This change narrows behavior, not architecture: the entry path must be single-pass from a UX perspective.

## Goals / Non-Goals

**Goals:**
- Keep one deterministic initial unread target calculation per semantic baseline.
- Keep one initial scroll-to-first-unread positioning flow per entry baseline (with bounded retries for the same unresolved target index only).
- Prevent unread-strip hide/show transitions and stabilization completion from scheduling new scroll realignment passes.
- Preserve existing unread counter monotonicity and seen transport semantics where possible.

**Non-Goals:**
- Redesign unread derivation rules or server reconciliation contracts.
- Remove `onScrollToIndexFailed` retry support for not-yet-mounted target cells.
- Change visual design of strip/FAB or platform-specific list presentation.

## Decisions

1. Single-pass entry scroll contract
   - Decision: entry flow computes first-unread target once per semantic baseline and executes only one programmatic positioning flow for that target.
   - Rationale: users experience a stable landing state; no second corrective motion.
   - Alternative considered: retain second pass but reduce delay. Rejected because delayed jumps remain visible and nondeterministic.

2. Retry is part of the same pass, not a second pass
   - Decision: `onScrollToIndexFailed` retries are allowed only to complete the original target alignment; retries cannot switch into a fresh recalculation cycle from strip/banner transitions.
   - Rationale: virtualization retries solve cell-mount timing, not UX policy.
   - Alternative considered: disable retries entirely. Rejected because first target can be unmounted on long lists.

3. Strip stabilization is scroll-neutral
   - Decision: unread-strip visibility changes (including hide-after-stabilization) do not trigger entry realignment scroll.
   - Rationale: strip state should not mutate already settled entry position.
   - Alternative considered: re-align when strip height changes. Rejected for now to avoid flicker and re-jump; product preference is stable initial landing.

4. Notification stabilization remains lifecycle-only
   - Decision: notification-entry guard release may change unread visibility state but does not enqueue additional auto-scroll work.
   - Rationale: stabilization solves unread truthiness, not scroll choreography.
   - Alternative considered: re-scroll after canonical state confirmation. Rejected as the core regression.

## Risks / Trade-offs

- [Risk] Without a second corrective pass, some rare edge combinations can leave target alignment a few pixels off ideal chrome boundary. -> Mitigation: keep accurate initial offset calculation and existing bounded retry path for the same target.
- [Risk] Existing tests might implicitly assert secondary-scroll side effects. -> Mitigation: rewrite those tests to assert single-pass behavior and absence of post-stabilization re-scroll.
- [Risk] Teams may reintroduce cleanup scrolls in future fixes. -> Mitigation: encode explicit negative requirements and regression scenarios in delta specs.
