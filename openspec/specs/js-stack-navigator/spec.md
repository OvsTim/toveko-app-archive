## Purpose

Define and formalize requirements for `js-stack-navigator` behavior in the mobile application.

## Requirements

### Requirement: Root stack uses JS-based navigator
`RootStack` SHALL use `createStackNavigator` from `@react-navigation/stack` instead of `createNativeStackNavigator` from `@react-navigation/native-stack`.

#### Scenario: Navigator is created with JS stack
- **WHEN** the app initialises the root navigator
- **THEN** the navigator SHALL be an instance of `createStackNavigator` from `@react-navigation/stack`

### Requirement: Swipe-back works on Android
The navigator SHALL have `gestureEnabled: true` in `screenOptions` so that the left-edge swipe-back gesture dismisses the current screen on Android.

#### Scenario: Swipe-back on Android
- **WHEN** a user swipes from the left edge of the screen on Android while a previous screen exists in the stack
- **THEN** the current screen SHALL be dismissed and the previous screen SHALL be shown

#### Scenario: iOS swipe-back unaffected
- **WHEN** the app runs on iOS
- **THEN** swipe-back SHALL continue to work as before

### Requirement: Screen options are remapped correctly
All screen options previously using native-stack-only props SHALL be remapped to their JS-stack equivalents with no visual regression.

#### Scenario: contentStyle remapped to cardStyle
- **WHEN** a screen previously used `contentStyle` to set background colour
- **THEN** the same background colour SHALL be achieved via `cardStyle`

#### Scenario: headerShadowVisible replaced by headerStyle
- **WHEN** a screen previously used `headerShadowVisible: false` to hide the header shadow
- **THEN** the shadow SHALL be removed via `headerStyle` elevation/shadow properties instead
