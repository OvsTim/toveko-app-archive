## Purpose

Define and formalize requirements for `channel-list-search-ui` behavior in the mobile application.

## Requirements

Channels screen search and empty-state UI behavior for scroll-triggered visibility, search field visual consistency, and no-channels placeholder presentation.


### Requirement: Search field visibility follows upward scroll intent

The ChannelList screen SHALL hide the search field on initial render and SHALL show the search field only after the user starts scrolling up in the list.

#### Scenario: Initial screen render

- **WHEN** the ChannelList screen is first displayed
- **THEN** the search field is not visible

#### Scenario: User scrolls down first

- **WHEN** the user scrolls down without first scrolling up
- **THEN** the search field remains hidden

#### Scenario: User starts scrolling up

- **WHEN** the user performs an upward scroll gesture in ChannelList
- **THEN** the search field becomes visible

### Requirement: Search input visual alignment is consistent

The ChannelList search input SHALL use matching vertical alignment for placeholder text and entered value text, and the search icon tint color SHALL match the placeholder color.

#### Scenario: Placeholder is shown

- **WHEN** the search input is empty and placeholder text is visible
- **THEN** the placeholder text is vertically aligned to the same baseline position used by entered value text

#### Scenario: User enters text

- **WHEN** the user types into the search input
- **THEN** the entered value text keeps the same vertical alignment as the placeholder state

#### Scenario: Icon color consistency

- **WHEN** the search input renders with placeholder text
- **THEN** the search icon tint color matches the placeholder text color

### Requirement: No-channels empty-state layout and copy (Figma Channels / No)

When the Channels list has no channels to show (success path, no active search query, empty list after filtering inactive), the empty state SHALL match Figma frame `12735:4382`: centered column with the unplugged-connection pictogram (`icon-channels-empty`, 40×40), heading «Каналы не подключены», supporting line «Обратитесь к вашему менеджеру», typography and `#A3A3A3` text color per that frame, 8px between icon and text block and 2px between the two lines.

#### Scenario: No channels available

- **WHEN** the ChannelList data set is empty and the user is not searching
- **THEN** the placeholder shows the unplugged-connection icon and both lines, centered in the list empty area

#### Scenario: Search mode unchanged

- **WHEN** the user has a non-empty search query and the filtered list is empty
- **THEN** the search “no results” placeholder is shown instead of the no-channels Figma empty state

#### Scenario: Empty-state hierarchy

- **WHEN** the no-channels placeholder is displayed
- **THEN** the heading uses section-scale emphasis and the subtitle uses smaller body-secondary scale, both centered
