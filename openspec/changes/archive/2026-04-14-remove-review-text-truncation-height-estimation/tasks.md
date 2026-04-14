## 1. Review Body Rendering

- [x] 1.1 Remove fixed line truncation from Channel Detail review body rendering in `ReviewCard`.
- [x] 1.2 Verify review card layout still preserves time-label clearance and action-row alignment after full-text rendering.

## 2. Height Estimation Alignment

- [x] 2.1 Update `estimateReviewCardContentHeight` and related helpers to remove capped body-line assumptions while keeping existing field caps where unchanged by spec.
- [x] 2.2 Re-check `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` usage against current card text column width so estimated heights remain consistent with rendered wrapping.

## 3. Unread Positioning Regression Safety

- [x] 3.1 Add or update tests covering long review-body rows to ensure `estimateChannelDetailReviewRowHeight` no longer underestimates due to a 4-line body cap.
- [x] 3.2 Add or update first-unread positioning tests/fixtures to confirm unread divider + first unread row remain visible with mixed short/long bodies.

## 4. Validation

- [x] 4.1 Run targeted tests for Channel Detail controller/layout logic and fix any regressions.
- [ ] 4.2 Perform manual iOS/Android sanity checks for unread entry behavior in channels with long review texts.
