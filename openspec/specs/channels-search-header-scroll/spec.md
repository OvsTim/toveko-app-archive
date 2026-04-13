## Purpose

Define and formalize requirements for `channels-search-header-scroll` behavior in the mobile application.

## Requirements

Channels screen header (title + search row) scroll behavior: collapse on scroll down, expand when list is at top; header height shrinks when collapsed.


### Requirement: Header expands when list is at top

The Channels screen header (title row and search row) SHALL collapse when the user scrolls the channel list down and SHALL expand again when the list is scrolled back to the top. The search row MUST be visible when the list content offset is at or near the top. When the header is collapsed, the header container height (background) MUST shrink so that no empty space remains below the title row.

#### Scenario: Scroll down then back to top

- **WHEN** the user scrolls the channel list down
- **THEN** the header collapses (search row hides or reduces)

#### Scenario: Scroll back to top restores search row

- **WHEN** the user has scrolled down and then scrolls the list back to the top (contentOffset.y at or near 0)
- **THEN** the header expands and the search row becomes visible again

#### Scenario: At top on load

- **WHEN** the Channels screen is shown with the list at the top
- **THEN** the search row is visible

#### Scenario: Header height shrinks when collapsed

- **WHEN** the user scrolls the channel list down and the header collapses
- **THEN** the header background height shrinks (no empty gap where the search row was)
