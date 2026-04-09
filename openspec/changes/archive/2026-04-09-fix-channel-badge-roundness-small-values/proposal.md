## Why

Channel badges with small unread counts (single-digit values) render with a non-circular shape, which makes the UI look inconsistent and visually off compared to larger badge values. We should fix this now because channel badges are a high-frequency UI element in the channels list and the issue is immediately noticeable.

## What Changes

- Update badge rendering rules so unread count badges stay perfectly circular for small values (especially `1-9`).
- Define consistent minimum size and layout behavior for badge containers when count text is short.
- Preserve existing behavior for multi-digit counts while ensuring visual continuity as counts move between one and two digits.
- Add/adjust UI checks for unread badge appearance across relevant channel list states.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-list-item-ui`: Update unread badge visual requirements so single-digit badge counts render as round badges with consistent sizing/alignment.

## Impact

- Affected code: channel list item UI component(s) and associated badge styling logic.
- APIs: no API contract changes.
- Dependencies: no new dependencies expected.
- Systems: channels list unread-indicator presentation on iOS and Android.
