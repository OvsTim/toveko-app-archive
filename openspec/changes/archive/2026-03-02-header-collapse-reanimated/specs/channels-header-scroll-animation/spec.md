# Channels header scroll animation

## ADDED Requirements

### Requirement: Scroll offset is provided on the UI thread
The Channels list scroll offset SHALL be provided via Reanimated's `useScrollOffset` hooked to an animated ref on the scrollable (e.g. `Animated.FlatList`), so offset updates run on the UI thread.

#### Scenario: Scroll offset updates without JS bridge
- **WHEN** the user scrolls the Channels list
- **THEN** the scroll offset value used for header collapse is updated on the native/UI thread (no `useNativeDriver: false`)

#### Scenario: Ref is attached to the list
- **WHEN** the Channels screen renders the list
- **THEN** the same ref passed to `useScrollOffset` is attached to the scrollable component (e.g. Reanimated `Animated.FlatList`)

---

### Requirement: Header collapse is driven by shared value and useAnimatedStyle
The header search row collapse (height, marginTop, opacity, translateY) SHALL be driven by a Reanimated shared value and `useAnimatedStyle` with `interpolate`, so style updates run on the UI thread. The collapse SHALL map scroll offset in the same range as before (e.g. 0–36px → progress 1→0).

#### Scenario: Search row collapses over scroll range
- **WHEN** scroll offset goes from 0 to the configured collapse range (e.g. 36px)
- **THEN** the search row animates from fully visible (height 36, opacity 1, marginTop present, translateY 0) to fully collapsed (height 0, opacity 0, marginTop 0, translateY -6) with no layout or visual change from current behaviour

#### Scenario: Animated styles use worklet interpolation
- **WHEN** the header renders
- **THEN** the collapsible search wrapper uses `useAnimatedStyle` that reads the scroll shared value and applies Reanimated `interpolate` for height, marginTop, opacity, and translateY

---

### Requirement: Search row tap target follows scroll threshold
The search row SHALL be considered expanded (tap target enabled) when scroll is at or below the at-top threshold (e.g. 24px), and collapsed (tap disabled) when scroll is at or above the collapse range (e.g. 36px). Between thresholds, the previous expanded state SHALL be preserved.

#### Scenario: Expanded at top
- **WHEN** scroll offset is ≤ at-top threshold (e.g. 24px)
- **THEN** search row is treated as expanded (e.g. `searchRowExpanded === true`, search button pressable)

#### Scenario: Collapsed after scroll range
- **WHEN** scroll offset is ≥ collapse range (e.g. 36px)
- **THEN** search row is treated as collapsed (e.g. `searchRowExpanded === false`, search button not pressable)

#### Scenario: Between thresholds
- **WHEN** scroll offset is between at-top threshold and collapse range
- **THEN** expanded/collapsed state does not change from its previous value

---

### Requirement: No UI or layout changes
The header SHALL retain the same layout, collapse range (e.g. 36px), thresholds, and look and feel as before; only the animation implementation SHALL change from React Native `Animated` to Reanimated.

#### Scenario: Same visual behaviour
- **WHEN** the user scrolls the Channels list
- **THEN** the header search row appears to collapse and expand identically to the previous implementation (same range, same timing relative to scroll)

#### Scenario: Same props surface for non-animation behaviour
- **WHEN** the header is used by the screen
- **THEN** it still receives and uses the same logical inputs: collapse range (px), search row expanded flag, and callbacks (onSearchPress, onProfilePress); only the type of scroll input SHALL change from `Animated.Value` to a Reanimated shared value
