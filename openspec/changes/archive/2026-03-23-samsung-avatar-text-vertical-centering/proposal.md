## Why

On Samsung Android devices, the avatar initials text in the `Avatar` component appears not vertically centered, while the same font setup looks correct on Pixel Android devices. This is a visual alignment/padding mismatch caused by Android font rendering differences (not a data issue).

## What Changes

- Android-only: apply an Android text centering workaround inside `src/components/Avatar/Avatar.tsx` for the initials `Text` element so it renders consistently across devices.
- Keep iOS rendering unchanged.
- Keep existing `Avatar` API behavior, including honoring `textStyle` overrides passed by callers (e.g. `ChannelCard`).

## Capabilities

### New Capabilities

- `avatar-initials-android-vertical-centering`: On Android, avatar initials text MUST use `includeFontPadding: false` and `textAlignVertical: 'center'` to correct vertical placement across Samsung devices.

### Modified Capabilities

- None.

## Impact

- UI only: avatar initials rendering in `src/components/Avatar/Avatar.tsx`.
- Affected screens: `ChannelDetailHeader` (avatar size 36) and `ChannelInfoHeader` (avatar size 100) where `Avatar` is used without a caller-provided `textStyle`.
- No API, navigation, or data-contract changes.

