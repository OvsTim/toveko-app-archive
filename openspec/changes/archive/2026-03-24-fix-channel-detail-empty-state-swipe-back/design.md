## Context

`ChannelDetailScreen` uses controller-driven state (`reviewsLoading`, `reviewsError`, `reviews`) to select one of three UI states: loading, error, or content. The current conditional branch for the empty state is inverted, so the wrong branch can render and interfere with expected navigation behavior during the no-data case.

## Goals / Non-Goals

**Goals:**
- Render `ChannelDetailEmptyState` only when there are no reviews and no loading/error state.
- Preserve standard back navigation behavior, including iOS edge swipe.
- Keep the fix minimal and scoped to state-selection logic.

**Non-Goals:**
- Redesign empty-state visuals.
- Refactor screen/controller architecture.
- Change header component behavior beyond what is needed for this bug.

## Decisions

- Correct the empty-state boolean branch in `ChannelDetailScreen` to align with state intent.
  - Why: This is the root cause and the lowest-risk fix.
  - Alternative considered: Adding gesture-specific navigation options. Rejected because it treats a symptom and not the wrong render path.

## Risks / Trade-offs

- [Risk] A simple conditional fix could miss another gesture blocker in styles/layout. -> Mitigation: verify both empty and non-empty states and run lints on edited files.
- [Trade-off] No new tests in this patch. -> Mitigation: include clear manual verification steps for empty-state navigation behavior.
