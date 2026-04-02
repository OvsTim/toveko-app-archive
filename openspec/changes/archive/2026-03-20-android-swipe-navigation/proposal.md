## Why

Android does not support swipe-back via the `gestureEnabled` option on `createNativeStackNavigator` — that option is **iOS-only** (see `@react-navigation/native-stack` types: `@platform ios`). Enabling swipe-back on Android requires the JS-based stack navigator (`@react-navigation/stack`), which implements gestures via `react-native-gesture-handler` and supports both platforms. This change documents the intent; the actual fix was delivered by `migrate-to-js-stack`.

## What Changes

- ~~Enable `gestureEnabled: true` in the `Stack.Navigator` `screenOptions` inside `RootStack.tsx` so swipe-back works on Android across all screens.~~ *(this alone does not work on Android with native-stack — see `migrate-to-js-stack`)*
- The real fix: replace `createNativeStackNavigator` with `createStackNavigator` (see `migrate-to-js-stack` change) so that `gestureEnabled: true` applies cross-platform.

## Capabilities

### New Capabilities

- `android-swipe-back`: Swipe-back gesture enabled on Android via the JS stack navigator's `gestureEnabled` option.

### Modified Capabilities

(none)

## Impact

- `src/navigation/RootStack.tsx` — navigator type changed in `migrate-to-js-stack`.
- The `gestureEnabled: true` screenOption set here is effective only after the JS stack migration.
- iOS unaffected (gesture already worked on both navigator types).
