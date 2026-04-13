## Context

Unread badge behavior in channel detail now combines route unread hints, channels cache metadata, strict unread derivation from reviews, and local consumed state. During notification entry on iOS, this state can transition quickly in the first render cycle. The current notification-entry guard is released as soon as channel and reviews data are present, which can happen before unread baseline initialization is complete.

## Goals / Non-Goals

**Goals:**
- Prevent unread badge flicker for notification/deep-link entry.
- Keep existing unread reconciliation logic intact while tightening guard release timing.
- Encode guard-release criteria as a testable lifecycle function.

**Non-Goals:**
- Redesign unread counting or scroll behavior.
- Change Android unread behavior.
- Introduce API-side unread protocol changes.

## Decisions

- Add a dedicated lifecycle predicate for notification guard release.
  - Rationale: guard-release logic should be explicit, deterministic, and independently testable.
  - Alternative considered: add arbitrary timeout before releasing guard. Rejected because it is timing-sensitive and device-dependent.
- Release notification guard only after unread baseline is initialized and the first unread value has been emitted.
  - Rationale: this guarantees UI visibility decisions are based on stabilized unread state, not intermediate transitions.
  - Alternative considered: keep existing `channel + reviews` gate and suppress only zero transitions. Rejected because it still allows transient positive badge flashes.

## Risks / Trade-offs

- [Risk] Guard might stay active too long if initialization never completes. -> Mitigation: release condition uses existing refs that are always populated as part of normal unread setup.
- [Risk] Real unread badge might appear slightly later on notification open. -> Mitigation: release immediately after stable unread emission, with no additional artificial delays.
