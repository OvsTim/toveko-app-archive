## Context

Android app build currently uses default Gradle output names (e.g. `app-release.apk`). Channel list uses `ChannelCard` with a `time` string styled with `colors.text.secondary` (neutral[500]); we want the date to be visually lighter.

## Goals / Non-Goals

**Goals:**
- Name release/debug APK outputs `toweco-<versionName>-<versionCode>.apk`.
- Style channel list date/time with a lighter color than secondary text.

**Non-Goals:**
- Changing version source (still from `defaultConfig` in build.gradle). No new theme tokens unless we reuse existing (e.g. placeholder).

## Decisions

1. **APK output name**  
   In `android/app/build.gradle`, inside the `android { }` block, use `applicationVariants.all { variant -> variant.outputs.all { output -> ... } }` to set `outputFileName` to `"toweco-${variant.versionName}-${variant.versionCode}.apk"`. Applies to both debug and release. No new Gradle properties; use existing `versionCode` and `versionName` from `defaultConfig`.

2. **Channel list date color**  
   In `ChannelCard`, change the `time` style from `colors.text.secondary` (neutral[500]) to a lighter gray. Use existing theme: `colors.text.placeholder` or `neutral[400]` so the date is clearly de-emphasized without adding new tokens.

## Risks / Trade-offs

- **Risk:** Some Gradle/AGP versions use different APIs for renaming outputs. **Mitigation:** Use the standard `applicationVariants.all` + `outputs.all` pattern; if the project uses a different structure (e.g. variant.outputs), adjust accordingly.
- **Trade-off:** Lighter date may be slightly harder to read in low contrast; placeholder (neutral[400]) is still WCAG-adequate for secondary UI.
