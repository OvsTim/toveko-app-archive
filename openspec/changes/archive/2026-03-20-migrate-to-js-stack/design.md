## Context

The app currently uses `createNativeStackNavigator` from `@react-navigation/native-stack`. The native stack delegates navigation transitions and header rendering to the platform's native navigation primitives (via `react-native-screens`). This gives near-native performance but limits gesture control: `gestureEnabled` is wired only to iOS's `UINavigationController` pop gesture — Android has no equivalent native hook exposed through this API.

`@react-navigation/stack` re-implements the stack transition in JavaScript using `react-native-reanimated` and `react-native-gesture-handler`. This makes swipe-back fully cross-platform and configurable. The peer deps are already installed.

## Goals / Non-Goals

**Goals:**
- Enable swipe-back gesture on Android (the actual motivation).
- Keep all existing screen-level header configurations working after the migration.
- No visual regression on iOS.

**Non-Goals:**
- Custom transition animations or gesture thresholds.
- Migrating the `material-top-tabs` navigator (separate package, unrelated).
- Performance benchmarking native vs JS stack.

## Decisions

**Use `createStackNavigator` from `@react-navigation/stack`**

The JS stack is the only React Navigation stack that supports `gestureEnabled` on Android without custom native code. All required peer deps (`react-native-gesture-handler`, `react-native-reanimated`, `react-native-screens`) are already in `package.json`.

Alternative considered: keeping `native-stack` and writing a custom native module to expose Android swipe-back. Rejected — high cost, maintenance burden, and React Navigation already solves this.

**Option remapping**

| native-stack | JS stack |
|---|---|
| `contentStyle` | `cardStyle` |
| `headerShadowVisible: false` | `headerStyle: { elevation: 0, shadowOpacity: 0, shadowColor: 'transparent' }` |
| everything else | same prop names |

`gestureEnabled: true` set at navigator `screenOptions` level applies to all screens; individual screens may override with `gestureEnabled: false` if needed.

## Risks / Trade-offs

- **JS stack is slightly heavier than native stack** (animated in JS thread) → acceptable for this app's scale; the gain in Android gesture UX outweighs it.
- **Header rendering differences** — the JS stack renders headers in JS, which may have minor pixel-level differences vs native headers → test on both platforms after migration.
- **`headerShadowVisible`** is not a valid prop on JS stack → if left in, it silently does nothing; replaced with style-based approach.

## Migration Plan

1. Install `@react-navigation/stack`.
2. Update `RootStack.tsx`: change import, swap `createNativeStackNavigator` → `createStackNavigator`, remap `contentStyle` → `cardStyle` and shadow options.
3. Remove `headerShadowVisible` usages; apply equivalent `headerStyle` shadow reset where needed.
4. Verify on Android (swipe-back works) and iOS (no regression).
5. Update `android-swipe-navigation` change artifacts to document the corrected understanding.
