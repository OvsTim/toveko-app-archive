# Tasks: Add Inter Font to App

## 1. Font assets and config

- [x] 1.1 Create `src/assets/fonts/` and add Inter TTF files (Inter-Regular, Inter-Medium, Inter-SemiBold, Inter-Bold) from Google Fonts
- [x] 1.2 Add or update `react-native.config.js` with `assets: ['./src/assets/fonts/']`
- [x] 1.3 Add `react-native-asset` (or `@callstack/react-native-asset`) as dev dependency and run `npx react-native-asset`
- [x] 1.4 Add postinstall script or document manual step for asset linking

## 2. Apply font in components

- [x] 2.1 In `Text.styles.ts`, add `fontFamily: typography.fontFamily.default` to base style
- [x] 2.2 Ensure Avatar text uses fontFamily (via Text component or explicit style)
- [x] 2.3 Ensure Input floating label and error text use fontFamily (via Text or explicit style)
- [x] 2.4 Verify Button, ChannelCard, ChannelsHeader use Text component and inherit fontFamily

## 3. Rebuild and verification

- [ ] 3.1 Rebuild iOS (`yarn ios`) and Android (`yarn android`)
- [ ] 3.2 Verify AuthScreen, ChannelsScreen, ChannelCard, Avatar, Button, Input display Inter on both platforms
- [ ] 3.3 Confirm no font fallback or loading errors in console/logcat
