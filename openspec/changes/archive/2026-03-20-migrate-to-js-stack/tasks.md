## 1. Install dependency

- [x] 1.1 Install `@react-navigation/stack` via npm

## 2. Migrate RootStack

- [x] 2.1 In `src/navigation/RootStack.tsx`, replace `import { createNativeStackNavigator } from '@react-navigation/native-stack'` with `import { createStackNavigator } from '@react-navigation/stack'`
- [x] 2.2 Replace `createNativeStackNavigator<RootStackParamList>()` with `createStackNavigator<RootStackParamList>()`
- [x] 2.3 Replace all `contentStyle` usages with `cardStyle`
- [x] 2.4 Replace all `headerShadowVisible: false` usages with the equivalent `headerStyle` shadow-reset properties (`elevation: 0, shadowOpacity: 0`)

## 3. Update android-swipe-navigation docs

- [x] 3.1 Update `openspec/changes/android-swipe-navigation/proposal.md` to note that `gestureEnabled` is iOS-only on native-stack and that the JS stack migration is the real fix
- [x] 3.2 Update `openspec/changes/android-swipe-navigation/design.md` accordingly
- [x] 3.3 Update `openspec/changes/android-swipe-navigation/specs/android-swipe-back/spec.md` to reflect dependency on JS stack
- [x] 3.4 Update `openspec/changes/android-swipe-navigation/tasks.md` to note the task is superseded
