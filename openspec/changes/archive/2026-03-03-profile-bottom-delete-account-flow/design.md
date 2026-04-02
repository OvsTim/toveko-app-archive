## Context

The profile flow now needs to cover two related actions in the lower section: logout and account deletion entry. Figma defines a three-step UX: updated Profile bottom actions, a dedicated Delete Account screen with irreversible-action messaging, and a confirmation modal before final delete intent.  
At this stage, backend account deletion is not available in scope, so the implementation must preserve current behavior and avoid introducing a fake server-side deletion contract.

## Goals / Non-Goals

**Goals:**
- Align profile bottom UI with the provided Figma screens.
- Add a dedicated Delete Account screen reachable from Profile.
- Add a confirmation modal for delete intent with explicit Yes/No actions.
- Keep logout available from Profile without changing existing logout behavior.
- Keep architecture consistent with screen-controller pattern by moving new state/events into controller hooks.

**Non-Goals:**
- Implement real account deletion API integration.
- Add new backend endpoints or modify existing auth contracts.
- Change unrelated profile data sections or global navigation behavior outside this flow.

## Decisions

- Use the existing profile capability and navigation stack instead of introducing a new capability.
  - Why: proposal scope is a requirement expansion of current profile UI, not a standalone domain.
  - Alternative considered: create a separate delete-account capability. Rejected for this phase to avoid fragmented ownership while behavior is still UI-only.

- Model delete flow as screen + modal state, with confirm action intentionally non-destructive for now.
  - Why: Figma requires explicit confirmation UX now, while product scope postpones backend deletion.
  - Alternative considered: hide the confirm modal until backend is ready. Rejected because design and UX sign-off require the interaction path.

- Keep logout behavior unchanged in this milestone.
  - Why: scope is delete-account UX and profile bottom layout; logout behavior changes are out of scope.
  - Alternative considered: refactor logout flow together with profile bottom update. Rejected to avoid unintended auth regressions.

- Keep copy and button hierarchy close to Figma, including destructive styling for delete controls.
  - Why: this is primarily a UI/UX parity change and visual semantics matter for risk communication.
  - Alternative considered: reuse neutral button styles for speed. Rejected due to reduced clarity for destructive intent.

## Risks / Trade-offs

- [User confusion: delete flow exists but final action is not implemented] -> Mitigation: keep implementation and copy explicit in code/docs, and avoid triggering silent side effects on confirm.
- [Future integration churn when backend deletion arrives] -> Mitigation: isolate delete-confirm handler behind controller methods so API wiring is localized later.
- [Regression in logout path while refactoring profile bottom section] -> Mitigation: preserve existing logout handler contract and verify it through manual QA on both platforms.
- [Navigation inconsistencies across profile and delete screens] -> Mitigation: use existing navigation patterns and shared header behavior already used in adjacent profile flows.

## Migration Plan

- Deploy as a regular app UI update; no data migration required.
- Rollback by reverting profile-bottom and delete-account screen changes if regressions appear.
- When backend deletion becomes available, extend controller confirm handler and spec delta without changing route structure.

## Resolved Product Decisions

- Confirm button ("Да") remains enabled at all times.
- Analytics events for this flow are out of scope for this phase.
- Firebase token cleanup on server is out of scope for this phase.
