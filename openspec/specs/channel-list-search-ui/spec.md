# Spec: channel-list-search-ui

Channels screen search and empty-state UI behavior for scroll-triggered visibility, search field visual consistency, and no-channels placeholder presentation.

## Requirements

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

### Requirement: No-channels empty-state typography and alignment

When ChannelList has no channels to show, the empty-state placeholder SHALL be center-aligned within the screen, use a lighter text color than before, and use the same font style as the search input.

#### Scenario: No channels available

- **WHEN** the ChannelList data set is empty and the empty state is rendered
- **THEN** the placeholder text is centered within the screen container

#### Scenario: Empty-state typography consistency

- **WHEN** the no-channels placeholder text is displayed
- **THEN** its font style matches the search input text style

#### Scenario: Empty-state color adjustment

- **WHEN** the no-channels placeholder text is displayed
- **THEN** its color is lighter than the previous ChannelList empty-state color
