## Why

On iOS, the Channel Info header can flicker for very short lists (for example 2 participants): a slight upward gesture collapses the header and it immediately expands back. This is perceived as a glitch and differs from Android behavior.

## What Changes

- Adjust short-list scroll behavior in Channel Info tabs to avoid bounce-driven offset resets that fight the forced collapse path.
- Keep short-list collapse/expand gestures working through the existing touch fallback logic.
- Apply the fix consistently to both Participants and Places tabs.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-info-header-scroll`: refine short-list behavior so minor upward gestures on iOS do not produce collapse-then-immediate-expand flicker.

## Impact

- Affected code: `src/screens/ChannelInfo/tabs/ParticipantsTabScreen.tsx`, `src/screens/ChannelInfo/tabs/PlacesTabScreen.tsx`.
- No API, backend, dependency, or navigation contract changes.
