## Purpose

TBD

## Requirements

### Requirement: Scroll-driven header collapse
The Channel Info header SHALL collapse and expand based on scroll offset using smooth interpolation over a single scroll range (collapse on scroll start), aligned with the channel list search row behavior. The transition SHALL use interpolated height, opacity, and optional translateY rather than a binary threshold flip. When the active tab list reaches the top boundary (`scrollTop == 0`) from a non-zero offset, the header SHALL play a short collapse -> expand boundary sequence and then end in the fully expanded state as on initial screen load.

#### Scenario: Collapse on scroll start
- **WHEN** the user scrolls the Participants or Places list from the top
- **THEN** the header begins collapsing immediately (no large threshold before collapse)

#### Scenario: Smooth interpolation
- **WHEN** scroll offset changes within the collapse range
- **THEN** the header visual state (expanded height/opacity, collapsed row height/opacity) changes smoothly via interpolation, not an abrupt switch

#### Scenario: Expand when back at top
- **WHEN** the user scrolls back to the top of the list
- **THEN** the header expands back to the full state smoothly; specifically, when the scroll reaches `scrollTop == 0` from a non-zero offset, it first traverses the collapse direction briefly (collapse -> expand) and then leaves the header expanded (matching initial screen state)
### Requirement: Header collapse and expand follow scroll continuously

The Channel Info header SHALL derive all visible and interactive behavior from the scroll position over the collapse range only. Opacity, height, and visibility of expanded vs. collapsed content MUST be driven by a single scroll-based interpolation (progress). There SHALL be no discrete state that flips at a scroll threshold (e.g. midpoint) for the purpose of showing or hiding header content or switching pointer events. **Exception:** at the exact top boundary moment (`scrollTop == 0` reached from non-zero), the header MAY follow a short boundary collapse -> expand sequence before settling fully expanded.

#### Scenario: Slow scroll through collapse range

- **WHEN** the user scrolls slowly (e.g. small scroll deltas) within the header collapse range on Android
- **THEN** the header transitions smoothly from expanded to collapsed (and vice versa) with no visible jump or snap between two states

#### Scenario: Boundary at scrollTop == 0 plays collapse then expand
- **WHEN** the active tab list transitions from `scrollTop > 0` to `scrollTop == 0`
- **THEN** the header plays a short collapse -> expand sequence and ends in the expanded state (same as the initial expanded screen load)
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
### Requirement: Channel title container is >= 70% width in both states

The Channel Info header SHALL render the channel title container at a width that occupies at least 70% of the available header/screen width in both expanded and collapsed states.

The channel title text SHALL remain centered in both states (centered horizontally relative to the device screen), and the title container width SHALL remain stable across the scroll-driven expanded/collapsed transition (only expanded/collapsed content visibility changes).

#### Scenario: Expanded state title width is >= 70%

- **WHEN** the header is in expanded state (top of active tab list)
- **THEN** the channel title area (avatar/name block container) occupies at least 70% of the available header/screen width and the name/subtitle text is centered within it

#### Scenario: Collapsed state title width is >= 70%

- **WHEN** the header is in collapsed state (active tab list scrolled past the collapse threshold)
- **THEN** the compact channel title row occupies at least 70% of the available header/screen width and the channel name/subtitle text is centered within it

#### Scenario: Transition does not change title container width

- **WHEN** the user scrolls within the header collapse range (expanded to collapsed or collapsed to expanded)
- **THEN** the title container width stays constant (>= 70%) and only the expanded vs collapsed layers change visibility via the existing scroll interpolation
### Requirement: Channel ID right inset in expanded state

When the header is in expanded state, the channel ID label SHALL be positioned with a right inset of exactly 16px from the device screen's right edge.

#### Scenario: Expanded state shows ID at 16px right inset

- **WHEN** the header is in expanded state and the channel has an `id`
- **THEN** the channel ID label appears 16px from the device screen's right edge (matching the header's right-side safe inset)
### Requirement: Header expansion lock based on active tab item count
When the active tab's item count is within the lock range [LOCK_EXPANDED_MIN, LOCK_EXPANDED_MAX] (inclusive, default 10–15), the header SHALL remain fully expanded regardless of scroll position. The lock MUST be evaluated on the UI thread inside the Reanimated animated style worklets so no JS-bridge round trip is introduced.

#### Scenario: Header locked when active tab has item count in range
- **WHEN** the focused tab contains between 10 and 15 items (inclusive)
- **THEN** the header expanded section maintains full height and full opacity at all scroll offsets

#### Scenario: Header NOT locked when count is below range
- **WHEN** the focused tab contains fewer than 10 items
- **THEN** the header behaves as if unlocked (normal collapse animation applies, though in practice the list does not overflow)

#### Scenario: Header NOT locked when count exceeds range
- **WHEN** the focused tab contains more than 15 items
- **THEN** the header collapses and expands normally driven by scroll position

#### Scenario: Lock re-evaluates on tab switch
- **WHEN** the user switches to a different tab
- **THEN** the lock state is immediately determined by the newly focused tab's item count, and the header resets to fully expanded (scrollY resets to 0 on tab focus)

#### Scenario: Lock re-evaluates when data loads after focus
- **WHEN** a tab is already focused and its item count changes (e.g. data finishes loading)
- **THEN** the lock is re-evaluated with the new count without requiring a tab switch
### Requirement: Snap target respects lock
When the lock is active, the snap-on-drag-end and snap-on-momentum-end logic SHALL always snap to offset 0 (fully expanded), never to the collapsed offset.

#### Scenario: Drag released in lock range snaps to expanded
- **WHEN** the user drags the list while the active tab is in the lock range and releases
- **THEN** the list scrolls back to offset 0 (header fully expanded)
### Requirement: Lock threshold constants are named
The numeric boundaries MUST be defined as named constants `LOCK_EXPANDED_MIN` and `LOCK_EXPANDED_MAX` in `channelInfoScrollConstants.ts`, not inlined at call sites.

#### Scenario: Constants used in scroll context and worklets
- **WHEN** the lock predicate is evaluated (both in worklets and in JS snap logic)
- **THEN** it reads `LOCK_EXPANDED_MIN` and `LOCK_EXPANDED_MAX` rather than literal numbers
### Requirement: Reanimated 4 UI-thread scroll value only

The Channel Info header SHALL use a Reanimated 4 `SharedValue<number>` as the single source of truth for scroll progress, updated exclusively by `useAnimatedScrollHandler` from the currently focused tab’s list.

#### Scenario: No JS listeners

- **WHEN** the user scrolls the active Participants or Places list
- **THEN** the header’s progress SHALL update without using React Native `Animated.Value` listeners (no `addListener`) and without per-frame JS updates.
### Requirement: Android jump/snap elimination (remove stabilization path)

The header scroll pipeline SHALL NOT use `stabilizeChannelInfoScrollOffset` (including the Android backward delta ignore behavior) for this animation rewrite.

#### Scenario: Slow reverse scroll near collapse range

- **WHEN** the user performs a slow reverse scroll on Android near the collapse range
- **THEN** the expanded/collapsed transition SHALL remain continuous with no visible jump or snap between two distinct states.
### Requirement: Back button remains pressable throughout the transition

The header SHALL provide a back button that is pressable at any scroll position in the collapse range, without a delayed boolean/timer gating mechanism (i.e. without `useDelayedScrollExpandCollapse`).

#### Scenario: Back tap at mid-range

- **WHEN** the user taps back while the header is between expanded and collapsed
- **THEN** the tap SHALL trigger navigation immediately and reliably.
### Requirement: Feature flag rollout (synchronous non-layout prop updates)

This change SHALL add Reanimated static feature flags in `package.json`:

- `ANDROID_SYNCHRONOUSLY_UPDATE_UI_PROPS`
- `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS`

and keep the animation logic correct under these flags.

#### Scenario: Transform safety with interactive elements

- **WHEN** synchronous non-layout UI prop updates are enabled
- **THEN** the implementation SHALL avoid applying `transform` animations to the view that contains the interactive back `Pressable` (to reduce touch gesture desync risk described by Reanimated docs).
