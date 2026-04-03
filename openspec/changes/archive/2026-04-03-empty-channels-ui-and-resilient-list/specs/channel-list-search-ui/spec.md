## MODIFIED Requirements

### Requirement: No-channels empty-state layout and copy (Figma Channels / No)

When the Channels list has no channels to show (success path, no search query, empty active list), the empty state SHALL match Figma frame `12735:4382`: a centered column with **«Каналы не подключены»** (Heading/Section typography, `#A3A3A3`), supporting text **«Обратитесь к вашему менеджеру»** (Body/Secondary scale, `#A3A3A3`), and the unplugged-connection pictogram at 40×40 (`iconChannelsEmpty`), with 8px between icon and text block and 2px between the two text lines.

#### Scenario: No channels available

- **WHEN** the ChannelList data set is empty after load (including when the API `result` was coerced from a non-array to an empty array) and the user is not searching
- **THEN** the placeholder shows the unplugged-connection icon, «Каналы не подключены», and «Обратитесь к вашему менеджеру», centered in the list empty area

#### Scenario: Search mode unchanged

- **WHEN** the user is in search mode or has a non-empty search query
- **THEN** the no-channels Figma empty state is not shown solely because the filtered list is empty; search “no results” behavior remains as implemented today

#### Scenario: Typography alignment

- **WHEN** the no-channels placeholder is displayed
- **THEN** both lines are horizontally centered; the heading uses section-style weight/size and the subtitle uses smaller body-secondary scale consistent with the design system
