## Why

Channel avatar labels are not vertically centered in all channel list surfaces, which makes the UI look uneven and harder to scan. Fixing this now keeps typography alignment consistent across the app and removes platform-specific text baseline jitter.

## What Changes

- Standardize avatar label text alignment so initials are visually centered inside channel avatars across all channel list surfaces.
- Apply platform-safe text style adjustments where needed (including disabling Android font padding) to keep label centering consistent.
- Define one shared centering rule for channel avatar text usage to avoid per-screen drift and regressions.
- Keep avatar size, color, and channel list behavior unchanged.

## Capabilities

### New Capabilities
- `channel-avatar-text-centering`: Defines consistent, visually centered avatar label text rendering for channel items across all channel list UI surfaces, including Android font padding behavior when required.

### Modified Capabilities
- None.

## Impact

- Affected code: Channel list/avatar text styles in Channels-related screen components and shared style utilities where avatar label typography is defined.
- APIs: No API or backend changes.
- Dependencies: No new dependencies.
- Systems: React Native UI layer only (iOS and Android rendering consistency).
