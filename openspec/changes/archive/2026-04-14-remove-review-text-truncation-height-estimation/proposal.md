## Why

Channel Detail currently clamps review body text to four lines, which hides part of the original review content and creates a mismatch between rendered row height and user expectations. We need to remove this truncation now while preserving reliable first-unread positioning, because unread entry depends on height estimation staying aligned with what is actually rendered.

## What Changes

- Remove review body line clamping in Channel Detail review cards so full review text is shown.
- Update Channel Detail row height estimation rules to model unbounded review body wrapping instead of a fixed four-line cap.
- Require unread-entry positioning and `getItemLayout` behavior to remain stable after the text expansion change, including large lists and mixed short/long bodies.
- Add regression-oriented acceptance scenarios for first-unread alignment under long text content.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-detail-screen`: Changes review card body rendering from fixed-line truncation to full text, and updates layout-estimation requirements used by unread positioning.

## Impact

- Affected specs: `openspec/specs/channel-detail-screen/spec.md` (delta in this change).
- Affected code areas: `src/components/ReviewCard/ReviewCard.tsx`, `src/screens/ChannelDetail/useChannelDetailController.ts`, and related Channel Detail layout estimation constants/tests.
- No API contract changes and no new dependencies.
