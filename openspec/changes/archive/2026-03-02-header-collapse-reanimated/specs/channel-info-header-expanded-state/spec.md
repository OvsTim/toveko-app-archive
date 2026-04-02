# Channel Info header expanded state (parity with Channels list)

## ADDED Requirements

### Requirement: Expanded/collapsed state uses hysteresis (at-top and collapse-range thresholds)
The Channel Info header expanded/collapsed state (e.g. for pointer events and tap targets) SHALL follow the same logic as the Channels list header: an at-top threshold and a collapse-range threshold; between them, the previous state SHALL be preserved. The header SHALL start expanded.

#### Scenario: Initially expanded
- **GIVEN** the user has just opened the Channel Info screen or scrolled to the top
- **WHEN** scroll offset is 0
- **THEN** the header is in the expanded state (expanded content visible and interactive, collapsed row not taking taps)

#### Scenario: Collapsed after scrolling past collapse range
- **WHEN** the user scrolls down and scroll offset reaches or exceeds the collapse range (e.g. 90px)
- **THEN** the header is treated as collapsed (collapsed row visible and interactive, expanded content not taking taps)

#### Scenario: Expanded again only when back at top
- **WHEN** the user has scrolled past the collapse range (header collapsed)
- **AND** the user scrolls back up
- **THEN** the header SHALL become expanded only when scroll offset is at or below the at-top threshold (e.g. 24px)

#### Scenario: Between thresholds preserves previous state
- **WHEN** scroll offset is strictly between the at-top threshold and the collapse range
- **THEN** the expanded/collapsed state SHALL NOT change from its previous value (hysteresis)

---

### Requirement: Threshold constants
The screen or scroll context SHALL use two distinct constants: an at-top threshold in px (e.g. 24) and a collapse range in px (e.g. 90). The same collapse range SHALL continue to drive the visual interpolation (header height/opacity) as today; the at-top threshold SHALL be used only for the discrete expanded/collapsed state used for pointer events and tap targets.

#### Scenario: Same visual collapse range
- **WHEN** the header is rendered
- **THEN** the existing scroll-driven interpolation (expanded block vs collapsed row) still uses the current collapse range (e.g. 0–90px → progress 1→0); no change to the visual collapse distance

#### Scenario: State logic uses both thresholds
- **WHEN** scroll offset is updated (e.g. in a listener or reaction)
- **THEN** expanded state is set to true when offset ≤ at-top threshold, false when offset ≥ collapse range, and left unchanged when offset is between the two

---

### Requirement: No change to Reanimated scope for Channel Info
This spec does not require migrating Channel Info scroll or header to Reanimated. The refactor SHALL only replace the current midpoint-based state toggle (e.g. `value < collapseRangePx/2`) with the hysteresis logic above; scroll may continue to be driven by `Animated.Value` and `setValue` from the focused tab.

#### Scenario: Implementation may keep Animated.Value for scroll
- **WHEN** implementing this spec
- **THEN** ChannelInfoScrollContext and useChannelInfoListScroll may continue to use React Native `Animated.Value` for scrollY; only the logic that derives expanded/collapsed from scrollY (e.g. in ChannelInfoHeader or a hook) SHALL change to use at-top and collapse-range thresholds with hysteresis
