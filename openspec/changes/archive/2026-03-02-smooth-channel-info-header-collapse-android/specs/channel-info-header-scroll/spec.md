## ADDED Requirements

### Requirement: Header collapse and expand follow scroll continuously

The Channel Info header SHALL derive all visible and interactive behavior from the scroll position over the collapse range only. Opacity, height, and visibility of expanded vs. collapsed content MUST be driven by a single scroll-based interpolation (progress). There SHALL be no discrete state that flips at a scroll threshold (e.g. midpoint) for the purpose of showing or hiding header content or switching pointer events.

#### Scenario: Slow scroll through collapse range

- **WHEN** the user scrolls slowly (e.g. small scroll deltas) within the header collapse range on Android
- **THEN** the header transitions smoothly from expanded to collapsed (and vice versa) with no visible jump or snap between two states

### Requirement: Scroll and header animation run on the UI thread

Scroll position SHALL be stored in a Reanimated shared value and updated from the list via `useAnimatedScrollHandler`. Header styles (opacity, height, transform) SHALL be derived with Reanimated's `useAnimatedStyle` and `interpolate` from that shared value so that no per-frame work runs on the JavaScript thread. The list SHALL use a scrollable component from react-native-reanimated (e.g. `Animated.FlatList`) with the animated scroll handler.

#### Scenario: Scroll event path does not introduce desync

- **WHEN** the user scrolls at any speed and the list emits scroll events
- **THEN** the header's progress (and thus opacity, height, transform) updates in sync with the scroll offset on the UI thread, without frame drops or visible steps

#### Scenario: Fast scroll through collapse range

- **WHEN** the user scrolls quickly through the collapse range
- **THEN** the header still reflects scroll position via the same interpolation; animation remains smooth and consistent with the scroll offset

#### Scenario: Back button always pressable

- **WHEN** the user taps the back control at any scroll position within the collapse range
- **THEN** the back action fires without requiring a discrete "expanded" or "collapsed" state to decide which row receives the tap

#### Scenario: Channel ID fades with expanded section

- **WHEN** the user scrolls within the collapse range and the channel has an ID
- **THEN** the channel ID visibility fades in and out with the expanded section (e.g. opacity tied to progress) and is never mounted or unmounted solely because a scroll threshold was crossed
