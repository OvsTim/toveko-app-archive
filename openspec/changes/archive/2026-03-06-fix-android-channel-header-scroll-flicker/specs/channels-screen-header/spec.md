# Channels Screen Header (delta)

## ADDED Requirements

### Requirement: Smooth collapse on Android

On Android, the header SHALL collapse and expand smoothly in response to scroll. When the user scrolls the channel list slowly, the header SHALL transition without flickering between collapsed and expanded state. Behaviour SHALL match iOS: no visible jumps or rapid toggling.

### Requirement: Scroll &gt; 0 → collapse; scroll returned to 0 → expand

The header state SHALL follow: (1) **scroll became more than 0** → collapse; (2) **scroll returned to 0** → expand. A tiny threshold (e.g. &lt; 1 px) MAY be used for “at 0” so the header expands when the list is at top and collapses as soon as the user scrolls. No other scroll thresholds SHALL drive header state.

#### Scenario: Slow scroll on Android

- **WHEN** the user scrolls the channel list slowly on an Android device
- **THEN** the header collapses as soon as scroll &gt; 0 and expands only when scroll returns to 0 (at top); no flicker

#### Scenario: Parity with iOS

- **WHEN** the user performs the same gesture on Android and on iOS
- **THEN** the header collapses when scroll &gt; 0 and expands when scroll is at 0 on both platforms

### Requirement: No discrete scroll state for header identity

The header SHALL NOT depend on discrete scroll-derived state (e.g. delayed expand/collapse boolean) for its identity or for triggering navigation options updates. Scroll-driven visibility (collapse/expand) SHALL be driven only by continuous scroll position (e.g. Reanimated shared value and useAnimatedStyle). The search row SHALL remain tappable when visible (height &gt; 0); when collapsed (height 0) it has no hit area and need not be explicitly disabled.

#### Scenario: No flicker from delayed state

- **WHEN** the user scrolls slowly so that a delayed “expanded”/“collapsed” state would flip after its commit delay
- **THEN** the header does not re-run setOptions or re-mount due to that state, and no flicker occurs

### Requirement: Fixed header layout height (no scroll feedback)

The header SHALL use a fixed layout height for the scroll-driven collapse region so that when the search row collapses or expands, the header's total height does not change. This prevents the scroll view from re-layouting when the header animates and avoids a feedback loop where header state change → layout change → scroll offset change → header state change. The search row SHALL be placed inside a fixed-height container (e.g. height = search row + gap); only the inner content (height, opacity, transform) SHALL animate.

#### Scenario: No flicker from layout feedback

- **WHEN** the user scrolls the channel list and the header collapses or expands
- **THEN** the header's layout height (space reserved in the navigator) remains constant, so the list's frame and reported scroll offset are not affected by the collapse animation

### Requirement: Stabilize scroll value used for header

The scroll offset used to drive the header SHALL be stabilized so that large backward jumps (e.g. from layout or reporting glitches on Android) are ignored. When the reported contentOffset.y drops by more than a small threshold from the current value, the value used for the header SHALL not change (ignore the jump). This prevents layout-induced scroll changes from making the header re-expand and flicker.

#### Scenario: No flicker from scroll jump

- **WHEN** the scroll view reports a sudden large decrease in contentOffset.y (e.g. layout-induced)
- **THEN** the header does not re-expand; the scroll value used for the header ignores the jump until the user scrolls up naturally

### Requirement: No layout change during collapse (break circular dependency)

A circular dependency SHALL be avoided: scroll position change → header collapses → scroll view observes layout/finger position change and rolls back → scroll position changes → header expands → repeat (flicker). To break the circle, the header SHALL NOT change any layout-affecting properties during the collapse/expand transition. Only visual-only properties (opacity, transform) SHALL be animated. Height, margin, minHeight, and any other layout-affecting properties SHALL remain constant so the scroll view never receives a layout update from the header and does not rollback. The search row SHALL sit in a fixed-height slot; the inner content SHALL collapse visually via opacity and translateY only (e.g. slide up and fade), with a smooth duration (e.g. 200 ms), so the transition is not a quick switch while still avoiding scroll rollback.

#### Scenario: No scroll rollback when header collapses

- **WHEN** the user scrolls the list and the header collapses (search row fades and slides up)
- **THEN** no layout-affecting property of the header or its slot changes, so the scroll view does not receive a layout update and does not rollback; the circular dependency is broken

### Requirement: Use React Native Animated API for header transition

The header collapse/expand transition SHALL be implemented with the React Native Animated API (Animated.Value, Animated.timing, interpolate). The timing animation SHALL use useNativeDriver: true so the transition runs on the native thread and remains smooth. Scroll position SHALL be read in an onScroll listener; the threshold rule (scroll &gt; 0 → collapse, scroll at 0 → expand) SHALL drive when to start the timing animation. Reanimated is not required for this behaviour.
