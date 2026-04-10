## Why

The unread count on the floating down-arrow control is currently over-suppressed and can stay hidden even when many unread reviews exist. This creates a navigation and awareness issue, so we need to re-validate and tighten the badge lifecycle now (show, decrement, reset) to restore predictable behavior.

## What Changes

- Re-verify the unread badge visibility rules on the floating scroll-to-latest control when the list is away from the newest edge.
- Correct unread display count initialization and re-sync logic so the badge appears whenever effective unread state requires it.
- Correct decrement behavior so the badge count reduces monotonically during valid read progression and does not disappear prematurely.
- Correct reset/clear behavior so the badge reaches zero only under valid consume conditions and does not remain permanently hidden across normal screen visits.
- Add explicit requirement coverage for badge appearance, reduction, and reset paths (including refetch/revisit edge cases).

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `channel-detail-screen`: refine normative behavior for the floating down-arrow unread badge lifecycle (appearance, decrement, and reset) so unread digits are visible when expected and only cleared under valid conditions.

## Impact

- Affected specs: delta updates under `openspec/changes/fix-unread-bottom-arrow-badge-logic/specs/channel-detail-screen/spec.md`.
- Affected app area: Channel Detail unread/badge logic in controller and floating control rendering in `tovecoApp/src/screens/ChannelDetail/*`.
- No API contract changes expected; existing unread cursor and seen endpoints remain in use.
- No new dependencies expected.
