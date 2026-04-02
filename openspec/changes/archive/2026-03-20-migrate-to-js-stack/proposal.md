## Why

`createNativeStackNavigator` from `@react-navigation/native-stack` implements the `gestureEnabled` option for iOS only — it is a no-op on Android. Enabling swipe-back on Android requires switching to the JS-based stack navigator (`@react-navigation/stack`), which implements gestures entirely in JavaScript via `react-native-gesture-handler` and therefore supports swipe-back on both platforms. This also supersedes the `android-swipe-navigation` change, whose `gestureEnabled: true` addition only took effect on iOS with the native stack.

## What Changes

- Add `@react-navigation/stack` dependency.
- Replace `createNativeStackNavigator` (from `@react-navigation/native-stack`) with `createStackNavigator` (from `@react-navigation/stack`) in `RootStack.tsx`.
- Map native-stack-specific options to their JS-stack equivalents:
  - `contentStyle` → `cardStyle`
  - `headerShadowVisible: false` → removed (replaced by `headerStyle` shadow reset)
- Set `gestureEnabled: true` at navigator level (now works on both iOS and Android).
- Update the `android-swipe-navigation` change artifacts to document that `gestureEnabled` on native-stack is iOS-only and that this migration is the actual fix.

## Capabilities

### New Capabilities

- `js-stack-navigator`: The root stack uses the JS-based navigator with cross-platform swipe-back gesture support.

### Modified Capabilities

(none — no existing spec files for navigation stack type)

## Impact

- `src/navigation/RootStack.tsx` — import and navigator type change; option name remapping.
- `package.json` / `node_modules` — new dependency `@react-navigation/stack`.
- `openspec/changes/android-swipe-navigation/` — proposal, design, spec, and tasks updated to reflect that the JS stack migration is the real fix.
- No behaviour change on iOS (gestures already worked).
- Peer deps (`react-native-gesture-handler`, `react-native-reanimated`, `react-native-screens`) already present.
