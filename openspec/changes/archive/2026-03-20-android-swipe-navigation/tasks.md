## 1. Enable swipe-back gesture on Android

- [x] 1.1 In `src/navigation/RootStack.tsx`, add `gestureEnabled: true` to the `Stack.Navigator` `screenOptions` prop

> Note: this task is a prerequisite of `migrate-to-js-stack`. The `gestureEnabled` flag only takes effect on Android once the navigator is switched to `createStackNavigator` (see `migrate-to-js-stack` change). The flag itself was set correctly here and was kept during that migration.
