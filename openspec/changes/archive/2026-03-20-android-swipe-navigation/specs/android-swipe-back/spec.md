## ADDED Requirements

### Requirement: Swipe-back gesture enabled on Android
The `RootStack` navigator SHALL have `gestureEnabled: true` in its `screenOptions`. This requirement is only effective when the navigator is `createStackNavigator` from `@react-navigation/stack` (see `migrate-to-js-stack`). On `createNativeStackNavigator`, `gestureEnabled` is iOS-only and has no effect on Android.

#### Scenario: User swipes back on Android
- **WHEN** the user swipes from the left edge of the screen on Android while on any screen with a previous entry in the back stack
- **THEN** the navigator SHALL dismiss the current screen and navigate to the previous screen

#### Scenario: Gesture can be overridden per screen
- **WHEN** an individual `Stack.Screen` provides `options={{ gestureEnabled: false }}`
- **THEN** swipe-back SHALL be disabled for that screen only, without affecting other screens

#### Scenario: iOS behaviour unchanged
- **WHEN** the app runs on iOS
- **THEN** swipe-back SHALL continue to work as before (iOS enables it by default on both navigator types)
