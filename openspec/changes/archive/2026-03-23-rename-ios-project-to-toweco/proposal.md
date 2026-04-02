## Why

The iOS project is currently named `tovecoapp`, which does not match the intended project identity `Toweco`. This mismatch creates confusion in iOS-native development and release workflows, so we need a targeted rename now.

## What Changes

- Rename the iOS project identifier from `tovecoapp` to `Toweco` across iOS project, workspace, and scheme references.
- Update iOS-native references that depend on the project name so the project builds and runs after the rename.
- Keep scope strictly limited to iOS project-level naming (including scheme names); do not change app display name, product branding, or Android project settings.

## Capabilities

### New Capabilities
- `ios-project-rename`: Define and enforce how the iOS project and scheme names are renamed consistently across native iOS project files while preserving existing runtime behavior.

### Modified Capabilities
- None.

## Impact

- Affected systems: iOS native project configuration (`ios/` project/workspace/scheme metadata and related references).
- Not affected: Android configuration, JavaScript/React Native runtime behavior, app display name shown to users.
- External APIs/dependencies: none expected.
