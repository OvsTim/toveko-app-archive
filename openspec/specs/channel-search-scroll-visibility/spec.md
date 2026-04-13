## Purpose

Define and formalize requirements for `channel-search-scroll-visibility` behavior in the mobile application.

## Requirements

Channels screen search bar visibility behavior based on scroll direction.


### Requirement: Search bar visibility follows scroll direction

The channels header search bar SHALL be visible on initial render, SHALL hide on downward scroll, and SHALL be visible on upward scroll.

#### Scenario: Initial render shows search

- **WHEN** the channels screen opens and list offset is at top
- **THEN** the search bar is visible

#### Scenario: Scroll down hides search

- **WHEN** the user scrolls down and list offset becomes greater than zero
- **THEN** the search bar is hidden

### Requirement: Search bar stays visible while scrolling up

The channels header search bar SHALL become visible when the user scrolls up and SHALL remain visible through continued upward scrolling.

#### Scenario: Upward scroll reveals search before reaching top

- **WHEN** the user scrolls up while list offset is still above zero
- **THEN** the search bar appears

#### Scenario: Continued upward scroll keeps search visible

- **WHEN** the user keeps scrolling up after the search bar has appeared
- **THEN** the search bar stays visible
