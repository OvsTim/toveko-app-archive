## Context

Channel Detail renders review rows through `ReviewCard`, while unread entry and first-unread auto-positioning rely on virtualized height estimates from `useChannelDetailController` (`estimateChannelDetailReviewRowHeight` and related helpers). Today, review body rendering is clamped to four lines, and the estimator also caps body lines to the same limit. Removing UI clamping without adjusting estimation would drift offsets, causing `scrollToLocation` to land above unread targets on long-text rows.

## Goals / Non-Goals

**Goals:**
- Show full review body text in Channel Detail cards without visual truncation.
- Keep `getItemLayout`-backed offsets consistent enough for first-unread and unread-marker alignment.
- Preserve existing unread lifecycle behavior (counter progression, seen batching/finalization), with no regressions introduced by row-height changes.
- Add focused coverage for long-body and mixed-body lists to protect unread-entry behavior.

**Non-Goals:**
- No redesign of card typography, spacing, or action-button layout beyond truncation removal.
- No API changes, pagination changes, or unread algorithm rewrites unrelated to height modeling.
- No attempt to make row estimates pixel-perfect for every possible string; the target is robust unread positioning under realistic content.

## Decisions

### 1) Remove `numberOfLines` clamp from review body rendering
Review body text in `ReviewCard` will render without a fixed line cap so users can read the full review in-place. This directly satisfies the product requirement and removes hidden content behavior.

Alternatives considered:
- Keep clamping and add expand/collapse controls: rejected because requirement is explicit full-text display, and this introduces additional interaction/state complexity.
- Increase cap from 4 to a higher fixed value: rejected because it still truncates content and does not solve the requirement.

### 2) Move estimator from capped body lines to uncapped body modeling
`estimateReviewCardContentHeight` will stop using a `maxLines` cap for body text, while preserving existing line estimation logic for other single/dual-line fields. This keeps height estimates directionally aligned with rendered content after truncation is removed.

Alternatives considered:
- Keep old capped estimate and rely on retries in `onScrollToIndexFailed`: rejected because systematic underestimation increases retries and unstable entry behavior on long lists.
- Replace estimation with runtime measurement only: rejected for now due to added complexity and potential performance costs in virtualized lists.

### 3) Preserve unread-entry reliability via requirement-level guardrails and tests
The change keeps existing unread-scroll orchestration but explicitly validates behavior for long/mixed review bodies. Tests should cover estimator monotonicity and first-unread alignment scenarios where body length materially increases row height.

Alternatives considered:
- Ship without additional coverage: rejected because this change touches the same primitives used by unread jump correctness.

## Risks / Trade-offs

- [Risk] Longer bodies increase row heights and can reduce apparent list density.  
  → Mitigation: expected product behavior; keep virtualization and list rendering unchanged.

- [Risk] Estimation can still differ from real render due to font metrics/content variance.  
  → Mitigation: remove major source of bias (4-line cap), keep bounded retry path for unmeasured targets, and add regression tests around unread entry.

- [Risk] Edge cases with extremely long text may increase initial render work near first unread.  
  → Mitigation: reuse existing bounded retry and target-index-aware render sizing; verify with long-body test fixtures.

## Migration Plan

1. Update review card to render full body text (remove fixed line cap).
2. Update Channel Detail row-height estimation to remove body max-line cap and keep constants aligned with rendered width.
3. Add/adjust tests for estimator behavior and first-unread positioning under long text.
4. Validate on both iOS and Android with channels containing unread blocks and mixed body lengths.

Rollback strategy:
- Revert this change set to restore previous truncation and capped estimation if unread entry stability regresses in QA.

## Open Questions

- Do we need an upper bound for pathological review-body lengths (for example, malformed provider payloads with huge blobs), or is full rendering acceptable as-is?
- Should we add a dedicated performance benchmark fixture for very large channels after this rollout, or rely on existing functional tests plus manual QA?
