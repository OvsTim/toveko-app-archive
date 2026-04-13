## Purpose

Define and formalize requirements for `review-row-bottom-spacing` behavior in the mobile application.

## Requirements
### Requirement: ReviewRow has 8px bottom spacing
`ReviewRow` wrapper SHALL include `paddingBottom: 8` so that vertical spacing between consecutive review rows is self-contained in the component.

#### Scenario: Reviews rendered in a list are visually separated
- **WHEN** multiple `ReviewRow` components are rendered one after another
- **THEN** each row has 8px of space below its content, producing consistent gaps between rows without any external margin overrides

#### Scenario: Last review in a section has consistent spacing
- **WHEN** a `ReviewRow` is the last item in a section
- **THEN** it still has 8px of padding below (no override zeroing it out)

### Requirement: ChannelDetailScreen does not override ReviewRow spacing
`ChannelDetailScreen` `renderItem` SHALL NOT apply `marginBottom` to the `listItemWrap` wrapper, as spacing is owned by `ReviewRow`.

#### Scenario: renderItem renders ReviewRow without spacing overrides
- **WHEN** `ChannelDetailScreen` renders a review item
- **THEN** the `listItemWrap` style does not include `marginBottom` and there is no conditional `{ marginBottom: 0 }` override
