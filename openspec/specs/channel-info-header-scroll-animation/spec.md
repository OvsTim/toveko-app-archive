## Purpose

Define and formalize requirements for `channel-info-header-scroll-animation` behavior in the mobile application.

## Requirements

Purpose: Two-state (expanded/collapsed) header driven by active tab scroll, thresholds, and animated transition.


### Requirement: Scroll-driven header states
The Channel Info header SHALL have two visual states, **expanded** and **collapsed**, driven by the scroll position of the currently active tab's list. The system SHALL use only the active tab's list scroll as the source of truth for header state. When the active tab list reaches the top boundary (`scrollTop == 0`) from a non-zero offset, the header SHALL briefly traverse the collapse direction (expanded -> collapsed) and then expand again, ending fully in the expanded state as on initial screen load.

#### Scenario: Default and at top — expanded
- **WHEN** the user opens Channel Info or the active tab's list is scrolled to the top (offset near 0)
- **THEN** the header is in expanded state: back button, large avatar (100px), channel name, and participant count are visible (Figma 9812-3681)

#### Scenario: Scroll down — stay expanded
- **WHEN** the user scrolls the active tab's list downward (content moves up, offset increases) but has not yet passed the collapse threshold
- **THEN** the header remains expanded (Figma 9985-3698)

#### Scenario: Scroll up past threshold — collapse
- **WHEN** the user scrolls the active tab's list upward past the defined collapse threshold (e.g. 80 px from top)
- **THEN** the header transitions to collapsed state: compact bar with back button and channel name (and optional small avatar) per Figma 9860-130552

#### Scenario: Scroll back to top — expand
- **WHEN** the user scrolls the active tab's list back so that offset is within the expand threshold (e.g. within 20 px of top)
- **THEN** the header transitions to expanded state; specifically, when the scroll reaches `scrollTop == 0` from a non-zero offset, the header first plays a short collapse -> expand boundary sequence and then leaves the header expanded (matching initial screen state)

#### Scenario: Only active tab drives header
- **WHEN** the user switches from one tab to another
- **THEN** the header state is determined by the newly active tab's list scroll position (or top/expanded if that tab has not been scrolled)

### Requirement: Animated transition between states
The header SHALL animate smoothly between expanded and collapsed states. The transition SHALL use a defined duration and easing (e.g. ~200–250 ms, ease-out).
When the top boundary (`scrollTop == 0` reached from non-zero) triggers the short boundary sequence, the collapse->expand part of that boundary must also be animated smoothly with the same expected duration/easing.

#### Scenario: Collapse is animated
- **WHEN** the header transitions from expanded to collapsed
- **THEN** the change in layout (height, visibility of avatar/subtitle, position of title) is animated rather than instant

#### Scenario: Expand is animated
- **WHEN** the header transitions from collapsed to expanded
- **THEN** the change in layout is animated with the same or symmetric behavior

#### Scenario: Boundary at scrollTop == 0 is animated
- **WHEN** the active tab list transitions from `scrollTop > 0` to `scrollTop == 0` (boundary-triggered)
- **THEN** the header plays an animated collapse -> expand boundary sequence and ends expanded

### Requirement: Collapsed layout content
In collapsed state, the header SHALL show: back button 32×32 (unchanged behavior), channel name (Heading/Section 16px, Inter 500, color #1C1B20), and subtitle (Body/Secondary 13px, color #8E8E93). It MAY show a 36×36 avatar (Figma uses opacity 0). Layout: row, padding 0 16px 0 8px. See `figma-parsed.md` for full tokens from Figma 9860-130552. It SHALL NOT show the large avatar (100px) or the 320px expanded background in collapsed state.

#### Scenario: Collapsed bar content
- **WHEN** the header is in collapsed state
- **THEN** the user sees a single compact row: back 32×32, centered channel name (16px) and subtitle (13px), optional 36px avatar; layout and colors per figma-parsed.md (node 9860-130552)

#### Scenario: Back and navigation unchanged
- **WHEN** the user taps the back button in either expanded or collapsed state
- **THEN** the app navigates back as today; behavior is unchanged

### Requirement: Scroll reporting from tab lists
Each tab content that contains a scrollable list (Участники, Локации) SHALL report scroll offset (and optionally direction) to a shared mechanism (e.g. context or callback) so that the header can derive expanded/collapsed. Only the scroll events from the currently visible tab SHALL affect header state.

#### Scenario: Participants list reports scroll
- **WHEN** the user scrolls the Участники list
- **THEN** scroll offset (and direction) is reported and the header updates its state according to thresholds

#### Scenario: Locations list reports scroll when active
- **WHEN** the user has selected Локации and scrolls the Локации list
- **THEN** scroll offset (and direction) from that list drives the header state

#### Scenario: Inactive tab scroll ignored
- **WHEN** the user is viewing Участники and the Локации tab's list is scrolled (e.g. if both are mounted)
- **THEN** the header state is not updated by the Локации list; only Участники scroll affects the header
