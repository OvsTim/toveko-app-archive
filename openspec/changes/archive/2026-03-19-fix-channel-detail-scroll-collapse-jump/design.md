## Context

The channel info screen in the channel detail flow animates between expanded and collapsed header layouts based on an animated `scrollY` value. Unlike the channels list screen, this path currently forwards raw list offsets directly into the shared animated value, so small backward offset spikes during smooth scrolling can abruptly push animation progress in the opposite direction and create a visible jump.

## Goals / Non-Goals

**Goals:**
- Make header collapse/expand transitions stable during continuous user scroll.
- Preserve current UX thresholds and timing behavior for when the header should be considered expanded or collapsed.
- Reuse the same stabilization approach already proven in channels scroll handling.
- Add focused tests around the stabilization behavior.

**Non-Goals:**
- Redesigning the header animation curve, durations, or visual layout.
- Changing channel detail data loading, tab navigation, or API behavior.
- Introducing new libraries for animation or gesture handling.

## Decisions

1. Introduce backward-spike filtering in `useChannelInfoListScroll` before writing to shared `scrollY`.
   - Rationale: this is the narrowest change at the source of signal noise, and mirrors the same anti-jitter intent as channels scroll handling while matching header interpolation needs.
   - Alternative considered: add damping inside `ChannelInfoHeader` animation interpolation. Rejected because interpolation should remain pure and consume already-sanitized scroll input.

2. Keep the existing expand/collapse hysteresis thresholds and delayed commit in `useDelayedScrollExpandCollapse`.
   - Rationale: the user-facing issue is jitter from noisy offsets, not threshold design.
   - Alternative considered: retune thresholds and commit delay. Rejected because it risks changing intended UX semantics and may hide, not fix, signal instability.

3. Use platform-specific backward-spike thresholds (Android > iOS) with a shared top re-expand threshold.
   - Rationale: Android emits noisier reverse deltas during smooth scroll in this screen, while iOS is already smooth; platform tuning minimizes Android jitter without over-constraining iOS.
   - Alternative considered: single threshold for both platforms. Rejected because it either leaves Android jitter or makes iOS upward motion feel sticky.

4. Validate behavior with unit tests for sanitized scroll progression.
   - Rationale: regression risk is high for subtle scroll interactions; test coverage around clamping protects future refactors.
   - Alternative considered: manual QA only. Rejected due to poor repeatability for edge-case offsets.

5. Update delayed expand/collapse state handling to avoid repeated timer rescheduling for the same target state.
   - Rationale: on slow Android scroll, high-frequency events can continuously reset the same pending transition, which makes discrete state commits feel unstable.
   - Alternative considered: remove delayed commit. Rejected because delay still helps avoid accidental toggles near thresholds.

6. Tighten Android re-expand gating to true top only in scroll stabilization.
   - Rationale: Android can emit false near-top offsets during slow scroll; allowing expand scheduling at those values causes repeated schedule/cancel churn.
   - Alternative considered: keep a high re-expand threshold and rely only on timer logic. Rejected because noisy offset values still enter the state machine too early.


## Risks / Trade-offs

- [Clamp too aggressively and ignore legitimate quick upward motion] -> Use a small ignore threshold consistent with existing channels implementation and keep raw values for true top detection where needed.
- [Behavior divergence between screens over time] -> Share constants/pattern and add tests that encode intended behavior.
- [Jitter still appears from other animation sources] -> Limit scope to scroll signal stabilization and verify visually on channel info screen after implementation.

## Migration Plan

1. Implement clamped scroll forwarding in channel info list scroll hook.
2. Add/adjust tests for backward-jump filtering and monotonic-forward updates.
3. Run targeted tests and lint checks for touched files.
4. Roll back by removing clamp logic if regressions appear in scroll responsiveness.

## Open Questions

- None.
