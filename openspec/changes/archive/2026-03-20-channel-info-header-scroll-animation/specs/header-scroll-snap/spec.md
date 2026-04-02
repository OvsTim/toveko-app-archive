## ADDED Requirements

### Requirement: Header follows scroll proportionally during active drag
While the user is actively scrolling the Channel Info list, the header's visual state (height, opacity, translateY) SHALL be continuously interpolated from the current `scrollY` value with no delay or timer-based commits.

#### Scenario: Header collapses as user scrolls down
- **WHEN** the user scrolls the list downward from offset 0
- **THEN** the header transitions from fully expanded toward fully collapsed in proportion to the scroll offset over the range [0, COLLAPSE_RANGE_PX]

#### Scenario: Header expands as user scrolls back up
- **WHEN** the user scrolls upward while the header is partially or fully collapsed
- **THEN** the header transitions back toward fully expanded in proportion to the scroll offset

### Requirement: Header snaps to a stable position on scroll end
When the user ends a drag gesture or scroll momentum finishes, `scrollY` SHALL animate to either 0 (fully expanded) or `COLLAPSE_RANGE_PX` (fully collapsed) via a short `Animated.timing` of ~180 ms with `Easing.out(Easing.cubic)`.

#### Scenario: Snap to expanded when drag ends below midpoint
- **WHEN** the user ends a drag and `scrollY < COLLAPSE_RANGE_PX / 2`
- **THEN** `scrollY` animates to 0, resulting in a fully expanded header

#### Scenario: Snap to collapsed when drag ends above midpoint
- **WHEN** the user ends a drag and `scrollY >= COLLAPSE_RANGE_PX / 2`
- **THEN** `scrollY` animates to `COLLAPSE_RANGE_PX`, resulting in a fully collapsed header

#### Scenario: Snap after momentum scroll ends
- **WHEN** a fling gesture decelerates and momentum ends
- **THEN** the snap animation runs from the final resting `scrollY` to the nearest stable position

#### Scenario: Snap target is clamped to valid range
- **WHEN** `scrollY` is negative (iOS rubber-band overscroll) at drag end
- **THEN** the snap target is clamped to 0 (not negative)

### Requirement: In-flight snap is cancelled on new drag
If a snap animation is in progress and the user starts a new drag gesture, the snap animation SHALL be stopped immediately and the header SHALL resume following the scroll position directly.

#### Scenario: New drag interrupts snap
- **WHEN** a snap animation is playing and `onScrollBeginDrag` fires
- **THEN** the snap animation is stopped and `scrollY` reflects the live scroll offset

### Requirement: No timer-based header state commit
The header expand/collapse behavior SHALL NOT use a delayed timer to commit a boolean state. There is no `commitDelayMs` mechanism in the Channel Info header.

#### Scenario: No deferred state flip
- **WHEN** the user holds the scroll position at a partially collapsed offset for more than 1 second
- **THEN** no discrete visual jump or state commit occurs; the header remains at the interpolated position until scroll ends

### Requirement: Pointer events match visual state
The expanded header content SHALL receive pointer events when the header is visually expanded (progress > 0.5) and the collapsed row SHALL receive pointer events when the header is visually collapsed (progress ≤ 0.5). This SHALL be derived from `scrollY`, not from a separate timer-based boolean.

#### Scenario: Correct hit target at expanded state
- **WHEN** `scrollY = 0` (header fully expanded)
- **THEN** the expanded content area is interactive and the collapsed row is not

#### Scenario: Correct hit target at collapsed state
- **WHEN** `scrollY = COLLAPSE_RANGE_PX` (header fully collapsed)
- **THEN** the collapsed row is interactive and the expanded content area is not

### Requirement: No top-edge bounce sequence
The top-edge bounce animation (collapse → expand animation sequence triggered when `scrollY` transitions to 0) SHALL be removed. There is no programmatic two-step animation on reaching the top of the list.

#### Scenario: Scroll to top produces no bounce animation
- **WHEN** the user scrolls to the very top of the list (offset = 0)
- **THEN** the header simply snaps to fully expanded via the standard snap-on-release logic with no intermediate collapse step
