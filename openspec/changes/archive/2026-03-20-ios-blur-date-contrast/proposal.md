## Why

On iOS, the date pill in the channel detail screen (both the sticky header pill and the section-footer separator pills) uses a `BlurView` with `blurType="light"` and a near-transparent overlay (`#0000000A`). The result is that the pill is visually indistinguishable from the list background, making dates hard to read.

## What Changes

- Increase the `overlayColor` opacity on iOS for the date pill `BlurView` so the pill has visible contrast against the background
- Adjust the date pill text color on iOS if needed to maintain legibility against the stronger overlay
- Changes are iOS-only; Android appearance is unchanged

## Capabilities

### New Capabilities
- `ios-blur-date-pill-contrast`: Platform-specific contrast fix for the date separator pill in ChannelDetailScreen — stronger overlay on iOS so the pill is visually distinct from the background

### Modified Capabilities
<!-- none -->

## Impact

- `src/screens/ChannelDetail/ChannelDetailScreen.tsx` — `overlayColor` prop on both `BlurView` usages (sticky pill + section footer)
- `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts` — possible text color tweak for `datePillText` on iOS
- iOS only; no Android, no navigation, no API changes
