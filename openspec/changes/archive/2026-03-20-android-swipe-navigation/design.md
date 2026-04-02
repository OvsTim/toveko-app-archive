## Context

The app uses a stack navigator for all screens. On iOS, swipe-back is enabled by default regardless of navigator type. On Android, swipe-back requires the JS-based stack navigator (`@react-navigation/stack`) because:

- `createNativeStackNavigator` (`@react-navigation/native-stack`): `gestureEnabled` is **iOS-only** — the Android platform has no equivalent hook in the native stack API.
- `createStackNavigator` (`@react-navigation/stack`): gestures are implemented in JS via `react-native-gesture-handler`, making `gestureEnabled` effective on Android too.

The actual migration to the JS stack was handled in the `migrate-to-js-stack` change. This change's task (`gestureEnabled: true` in `screenOptions`) is correct but only takes effect once the JS stack is in place.

## Goals / Non-Goals

**Goals:**
- Enable swipe-back on Android for the entire `RootStack` navigator.
- Use the built-in React Navigation API — no new libraries or custom gesture handlers.

**Non-Goals:**
- Per-screen gesture configuration (all screens get the same default).
- Customising gesture direction, velocity, or threshold.
- Changing iOS behaviour (already works).

## Decisions

**`gestureEnabled: true` in `Stack.Navigator` `screenOptions` — requires JS stack**

Setting `gestureEnabled: true` at the navigator level covers all screens consistently and is the idiomatic approach. However, it only works cross-platform with `createStackNavigator`; with `createNativeStackNavigator` it silently applies only to iOS.

Per-screen override: individual screens can still set `gestureEnabled: false` in their own `options` to block the gesture (e.g., mid-submit forms).

## Risks / Trade-offs

- **Screens that must block back navigation** (e.g. a form mid-submit) → can override with `gestureEnabled: false` per-screen.
- **Dependency on JS stack migration** — this change is inert without `migrate-to-js-stack` being applied first.
