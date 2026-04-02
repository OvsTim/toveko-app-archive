# Spec: Channel Info Screen (delta)

## ADDED Requirements

### Requirement: Scroll-driven header expand and collapse
The Channel Info top header section SHALL support scroll-driven expand and collapse states. When the user scrolls the active tab’s list, the header SHALL transition between expanded (full layout: back, large avatar, channel name, participant count) and collapsed (compact bar: back, channel name, optional small avatar) according to scroll offset and direction. Requirements for thresholds, animation, and scroll source are defined in the channel-info-header-scroll-animation spec.

#### Scenario: Header responds to list scroll
- **WHEN** the user scrolls the list in the currently active tab (Участники or Локации)
- **THEN** the header expands or collapses according to the rules in channel-info-header-scroll-animation

#### Scenario: Tab switch and header state
- **WHEN** the user switches between Участники and Локации
- **THEN** the header state is determined by the newly active tab’s list scroll position as specified in channel-info-header-scroll-animation
