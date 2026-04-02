## Why

Android builds should produce APKs with a predictable name (toweco + version) for distribution and debugging. Channel list dates should be visually de-emphasized so the main content (channel name, preview) stands out.

## What Changes

- **Android build**: Set the output APK filename to `toweco` + version name + version code (e.g. `toweco-1.0-1.apk`) via Gradle configuration.
- **Channel list**: Use a lighter text color for the date/time in each channel row so it reads as secondary to the channel name and preview.

## Capabilities

### New Capabilities

- `android-apk-output-name`: APK output filename is `toweco-<versionName>-<versionCode>.apk`.
- `channel-list-date-lighter`: Date/time in the channel list (ChannelCard) uses a lighter color than current secondary text.

### Modified Capabilities

- (none)

## Impact

- **Android**: `android/app/build.gradle` — add logic to set output file name for application variants.
- **UI**: `src/components/ChannelCard/ChannelCard.tsx` — style the time text with a lighter color (e.g. theme placeholder or neutral[400]).
