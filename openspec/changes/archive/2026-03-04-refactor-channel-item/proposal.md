## Why

The channel list item in the app no longer matches the current Figma definition used on the channels screen, and the same mismatch appears in channel search results. We need to align both surfaces now so channel entries are visually consistent and ready for further UI iteration without carrying old structure (especially the description line).

## What Changes

- Refactor the channel card item used in the channels list and channel search results to match the updated Figma nodes for the screen and item component.
- Remove the description/subtitle row from channel items and keep the card content focused on avatar, channel name, and unread counter state.
- Adjust channel name presentation to the new typography/spacing behavior defined in the updated design.
- Adjust unread counter presentation (badge sizing, alignment, and text behavior) to match the new item variants.
- Adjust avatar sizing to match updated design dimensions across item variants while keeping existing avatar rendering logic unchanged.

## Capabilities

### New Capabilities
- `channel-list-item-ui`: Defines the visual and structural requirements for channel list items used in both main list and channel search results, including avatar, name, unread counter, and variant-specific layout.

### Modified Capabilities
- None.

## Impact

- Affected specs: new delta spec at `openspec/changes/refactor-channel-item/specs/channel-list-item-ui/spec.md`.
- Affected app areas: channels list screen, channel search results screen/list, and reusable channel item/card component(s) used by both.
- No backend API or data contract changes.
- No new dependencies expected.
