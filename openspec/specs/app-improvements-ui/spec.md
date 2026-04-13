## Purpose

Define and formalize requirements for `app-improvements-ui` behavior in the mobile application.

## Requirements

### Requirement: Channel item name and description alignment to avatar

The channel item SHALL align the channel name to the avatar top. The channel description (location/preview text) SHALL be positioned so that its vertical midpoint aligns with the avatar's vertical midpoint (i.e. the description block is centered within the avatar's height band).

#### Scenario: Channel item with name and description is rendered

- **WHEN** a channel item with a channel name and description is rendered
- **THEN** the channel name aligns to the avatar top, and the vertical center of the description text block aligns with the vertical center of the avatar

### Requirement: Review item typography increased except review time

The review item SHALL use a font size increased by 2px for all text elements except the review time. The review time SHALL keep its current font size unchanged.

#### Scenario: Review item text sizes

- **WHEN** a review item is rendered
- **THEN** every text element other than the review time uses fontSize equal to (previous size + 2), and the review time uses the unchanged fontSize

### Requirement: Channel info collapsed shows empty view instead of avatar

When channel info is in collapsed state, the system SHALL render an empty view in place of the avatar. No avatar image or placeholder asset SHALL be shown in that slot.

#### Scenario: Collapsed channel info layout

- **WHEN** channel info is in collapsed state
- **THEN** the avatar slot contains an empty view (no image or avatar component), and layout/spacing is preserved

### Requirement: Channel info name-to-participants margin is 2px

The channel info SHALL use a margin of 2px between the channel name and the participants counter.

#### Scenario: Channel info header spacing

- **WHEN** channel info is rendered with channel name and participants counter visible
- **THEN** the vertical (or relevant) spacing between the channel name and the participants counter is 2px
