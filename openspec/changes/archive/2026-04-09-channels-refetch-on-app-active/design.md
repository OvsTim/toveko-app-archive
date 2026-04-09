## Context

`useChannelsController` already forces network refetch on screen focus via `useFocusEffect(refetch)`, and users can refresh manually with pull-to-refresh. A gap remains when users background the app and return to it without changing navigation focus: the screen stays mounted and may continue showing stale channel data.

## Goals / Non-Goals

**Goals:**
- Trigger channels list network refetch when the app transitions to active state.
- Keep implementation local to the Channels screen controller.
- Avoid duplicate listeners or lifecycle leaks.

**Non-Goals:**
- Changing query client global defaults.
- Refetching unrelated screen queries on app active.
- Introducing background polling.

## Decisions

- Subscribe to `AppState` inside `useChannelsController` and detect transitions into `active`.
  - Rationale: localized, minimal-risk fix that directly addresses the stale-list scenario.
  - Alternative considered: global app-level refetch orchestration; rejected as broader than required for this issue.
- Keep existing `useFocusEffect(refetch)` intact.
  - Rationale: focus refetch and app-active refetch solve different entry points and complement each other.
- Use previous app state tracking (`useRef`) to ensure refetch happens only on transition to `active`, not on every state callback.
  - Rationale: prevents redundant network requests.

## Risks / Trade-offs

- [Risk] App active and navigation focus events can occur close together, causing near-duplicate refetches -> Mitigation: TanStack Query deduplicates in-flight requests for the same key; behavior remains safe.
- [Risk] Refetch while unauthenticated -> Mitigation: query hook `enabled: authStore.isAuthenticated` already prevents query execution.

## Migration Plan

- No migration required.
- Rollback is straightforward by removing the added app-state listener effect in `useChannelsController`.

## Open Questions

- None.
