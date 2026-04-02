## 1. Reproduce and define stabilization behavior

- [x] 1.1 Confirm the jump behavior on channel info header during smooth scroll and document the raw-vs-effective scroll expectation from the new spec.
- [x] 1.2 Identify the exact channel info scroll hook boundaries where offset sanitization should be applied without changing header visual design.

## 2. Implement channel info scroll stabilization

- [x] 2.1 Add backward-jump ignore/clamp behavior to `useChannelInfoListScroll` so small reverse deltas do not drive header animation backward.
- [x] 2.2 Keep focused-tab guard behavior intact and ensure stabilized offsets are the only values written to shared `scrollY`.

## 3. Validate and prevent regressions

- [x] 3.1 Add or update tests for deterministic stabilized offset output, including small backward spikes and normal forward progression scenarios.
- [x] 3.2 Run targeted lint/tests for touched files and update task statuses to completed.
