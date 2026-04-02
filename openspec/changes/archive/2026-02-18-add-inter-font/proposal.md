# Proposal: Add Inter Font to App

## Why

Inter is specified in the Figma design system (Товеко UI Kit v2) and in `src/types/theme.ts` as `typography.fontFamily.default`. Currently the theme references Inter, but no font files are bundled and styles do not apply `fontFamily`, so the system default font (San Francisco on iOS, Roboto on Android) is used instead. We need to add, link, and apply Inter so the app matches the design system.

## What Changes

- Add Inter font files to the app assets and link them for both iOS and Android.
- Configure `react-native.config.js` and use `react-native-asset` (or equivalent) for linking.
- Update components to apply `fontFamily: typography.fontFamily.default` so Inter is used everywhere text is rendered.
- Verify Inter displays correctly on Auth, Channels, ChannelCard, Avatar, Button, Input, and other text-heavy screens.

**Non-goals for this change:** variable fonts, font subsetting, loading fonts dynamically; only static TTF linking and application.

## Capabilities

### New Capabilities

- **inter-font**: Inter font family bundled and linked for iOS and Android; theme exposes `typography.fontFamily.default: 'Inter'`; Text component and all text-rendering components apply Inter via the theme; visual verification confirms Inter displays on key screens.

### Modified Capabilities

- **Text component**: Base style adds `fontFamily: typography.fontFamily.default`.
- **Avatar, Button, Input, ChannelCard, ChannelsHeader**: Ensure text styles use theme font (via Text component or explicit `fontFamily`).

## Impact

- **Dependencies:** New dev dependency: `react-native-asset` (or `@callstack/react-native-asset`).
- **Assets:** New `src/assets/fonts/` with Inter TTF files (Inter-Regular, Inter-Medium, Inter-SemiBold, Inter-Bold).
- **Config:** New or updated `react-native.config.js` with `assets: ['./src/assets/fonts/']`; postinstall or documented step to run `npx react-native-asset`.
- **Code:** Text.styles.ts adds `fontFamily` to base; Avatar and other components that style text directly add `fontFamily` where needed.
- **Platform:** iOS Info.plist and project.pbxproj updated; Android res/font and font registration updated (via react-native-asset).
