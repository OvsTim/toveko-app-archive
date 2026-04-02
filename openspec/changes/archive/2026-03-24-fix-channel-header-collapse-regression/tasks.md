## 1. Scroll Logic Stabilization

- [x] 1.1 Refactor `useChannelInfoListScroll` to reset forced-collapse guard on expanded-at-top states (not only momentum lifecycle).
- [x] 1.2 Implement short-list collapse eligibility based on viewport-fit signal and preserve `collapse-on-any-positive-scroll` semantics for short-list mode.
- [x] 1.3 Normalize tab focus/re-entry state sync so stale guard state does not block repeated collapse attempts.

## 2. Tab Integration

- [x] 2.1 Update `ParticipantsTabScreen` to provide viewport-fit information to scroll logic instead of relying only on item-count threshold.
- [x] 2.2 Update `PlacesTabScreen` with the same viewport-fit integration and ensure behavior parity with participants tab.
- [x] 2.3 Verify single-tab channel mode (participants-only) uses the same short-list detection and collapse behavior.

## 3. Regression Verification

- [x] 3.1 Validate scenario: first collapse works, manual re-expand, second collapse works in the same session.
- [x] 3.2 Validate scenario: multi-channel with few participants/few places collapses reliably on small positive drag.
- [x] 3.3 Validate no regression in normal long-list behavior (snap and expand/collapse transitions remain stable).
