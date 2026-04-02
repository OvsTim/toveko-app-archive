## Context

`ReviewCardButtons` currently renders up to three actions: `К автору`, `К отзыву`, and `Ответить`. Visibility is driven by URL presence (`userUrl`, `reviewUrl`, `answerUrl`). Product direction for this iteration is to hide only `К автору` without changing data flow or other actions.

## Goals / Non-Goals

**Goals:**
- Remove `К автору` from the rendered action set.
- Preserve behavior for `К отзыву` and `Ответить`.
- Keep the change localized to `ReviewCardButtons` and easy to revert.

**Non-Goals:**
- No changes to API contracts or `ReviewItem` shape.
- No redesign of button layout/styling beyond what naturally results from removing one button.
- No modification of modal behavior for remaining actions.

## Decisions

1. Hide `К автору` at render-level in `ReviewCardButtons`.
   - Rationale: smallest and safest change surface.
   - Alternative considered: remove `userUrl` from upstream props. Rejected because it creates unnecessary API/data coupling for a temporary UI decision.

2. Keep existing state and modal flow untouched except unused author trigger path.
   - Rationale: avoids side effects and keeps revert simple.
   - Alternative considered: refactor modal flow to remove `toAuthor` branch entirely. Rejected for now to minimize risk for a temporary change.

## Risks / Trade-offs

- [Temporary dead code around author action] -> Mitigation: keep scope small and document temporary nature in OpenSpec/task list.
- [Future confusion about why button is hidden] -> Mitigation: explicit OpenSpec capability and task notes for restoration path.
