## Why

The `К автору` action should be temporarily hidden to match the current product decision and avoid exposing a navigation path that is not needed right now. Doing this now keeps the review card UI aligned with expected behavior and reduces accidental taps to author pages.

## What Changes

- Hide the `К автору` button in review card actions for all review rows.
- Keep the existing `К отзыву` and `Ответить` actions unchanged.
- Keep data contracts (`userUrl`, `reviewUrl`, `answerUrl`) intact so the button can be restored later without API changes.
- Update OpenSpec artifacts to document this temporary behavior change and implementation scope.

## Capabilities

### New Capabilities
- `review-card-author-button-visibility`: Defines temporary suppression of the `К автору` action while preserving the rest of review action behavior.

### Modified Capabilities
- None.

## Impact

- Affected UI code: `src/components/ReviewCardButtons/ReviewCardButtons.tsx`.
- No backend/API changes and no dependency changes.
- Minimal UX impact limited to one hidden action in the review card button set.
