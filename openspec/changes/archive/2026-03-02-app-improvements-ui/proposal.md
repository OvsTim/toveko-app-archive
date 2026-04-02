# App improvements (UI)

## Why

Several UI details in channel and review surfaces are misaligned or use suboptimal typography and spacing. Aligning and tightening these improves visual consistency and readability without changing behavior.

## What Changes

- **Channel item**: Center the channel description vertically relative to the channel avatar (align to avatar center instead of top/baseline).
- **Review item**: Increase font size by 2px for all text except the review time (review time keeps current size).
- **Channel info (collapsed)**: Replace the avatar in the collapsed state with an empty view.
- **Channel info**: Reduce the margin between the channel name and the participants counter to 2px.

## Capabilities

### New Capabilities

- `app-improvements-ui`: Layout and typography tweaks for channel item (description alignment), review item (font +2px except review time), and channel info (collapsed: empty view instead of avatar, name–participants margin 2px).

### Modified Capabilities

- (none — no existing specs in `openspec/specs/`)

## Impact

- **Affected code**: Channel item component, review item component, channel info component (and their styles). Likely under `tovecoApp/src/` (components/screens that render channels and reviews).
- **APIs / dependencies**: None.
- **Systems**: UI only; no backend or contract changes.

