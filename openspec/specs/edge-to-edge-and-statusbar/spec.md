## Purpose

Define and formalize requirements for `edge-to-edge-and-statusbar` behavior in the mobile application.

## Requirements


### Requirement: Edge-to-edge display is enabled via react-native-edge-to-edge

The app SHALL use the `react-native-edge-to-edge` library to enable edge-to-edge display so that content can extend under transparent system bars on Android (and remain consistent on iOS).

#### Scenario: Library is installed and linked

- **WHEN** the project is built
- **THEN** `react-native-edge-to-edge` SHALL be listed in `package.json` dependencies
- **AND** iOS SHALL have the library linked (e.g. via CocoaPods)
- **AND** Android SHALL have the library linked (e.g. via autolinking)

#### Scenario: Android theme uses edge-to-edge parent

- **GIVEN** the Android app theme is defined in `android/app/src/main/res/values/styles.xml`
- **WHEN** the theme is applied
- **THEN** `AppTheme` SHALL have a parent theme provided by the library (e.g. `Theme.EdgeToEdge`) instead of `Theme.AppCompat.DayNight.NoActionBar`
- **AND** existing theme customizations (e.g. `android:editTextBackground`) SHALL be preserved where applicable

#### Scenario: Safe areas are still respected

- **WHEN** edge-to-edge is enabled
- **THEN** the app SHALL continue to use `SafeAreaProvider` from `react-native-safe-area-context`
- **AND** screens SHALL use safe area insets or `SafeAreaView` so that content is not obscured by system bars

### Requirement: System bars are controlled by the edge-to-edge library

The app SHALL use the edge-to-edge library's API (e.g. `SystemBars` component) to control the status bar and navigation bar, and SHALL NOT rely on React Native's built-in `StatusBar` for the default app-wide appearance when edge-to-edge is enabled.

#### Scenario: SystemBars is rendered at app root

- **GIVEN** the app root (e.g. `App.tsx`)
- **WHEN** the app is mounted
- **THEN** the library's system bar component (e.g. `SystemBars`) SHALL be rendered at the root level (e.g. inside or immediately after `SafeAreaProvider`)
- **AND** there SHALL be no `StatusBar` component from `react-native` used for the default app-wide bar style

#### Scenario: No conflicting StatusBar usage

- **WHEN** the codebase is searched for `StatusBar` (from `react-native`)
- **THEN** usages that set the global status bar style SHALL be removed or replaced with the edge-to-edge library's API
- **AND** the default bar style SHALL be defined only via the library's component or API

### Requirement: Default status bar style is dark-content app-wide

The default status bar style SHALL be dark-content (dark icons/text on a light status bar background) for the entire app, regardless of system color scheme.

#### Scenario: SystemBars is configured for dark-content

- **GIVEN** the root `SystemBars` (or equivalent) configuration
- **WHEN** the app runs
- **THEN** the status bar SHALL be configured with the style that corresponds to dark-content (e.g. `style="dark"` in react-native-edge-to-edge)
- **AND** this configuration SHALL apply to all screens unless explicitly overridden in a later change

#### Scenario: No color-scheme-based switching for default bar style

- **WHEN** the app root sets the default system bar style
- **THEN** the implementation SHALL NOT use `useColorScheme()` (or equivalent) to choose between light-content and dark-content for the status bar
- **AND** the chosen default SHALL be dark-content only

#### Scenario: Visual verification

- **WHEN** the app runs on iOS and Android (simulator or device)
- **THEN** the status bar SHALL display with dark-content (readable dark icons/text on a light bar) on all main screens
- **AND** the navigation bar on Android SHALL be consistent with the chosen edge-to-edge setup (transparent or semi-opaque per library defaults)

### Requirement: Implementation is verifiable

The implementation SHALL be verifiable by build, code inspection, and manual run.

#### Scenario: Verification checklist

- **WHEN** implementing this spec
- **THEN** the following SHALL be verified:
  1. `react-native-edge-to-edge` is in `package.json` and linked on iOS and Android
  2. Android `styles.xml` uses the library's edge-to-edge parent theme
  3. `App.tsx` (or equivalent root) renders `SystemBars` with dark-content style and does not render `StatusBar` for default style
  4. No other file sets a different global status bar style unless intended for a future feature
  5. App runs on iOS and Android with content under system bars where expected and status bar visibly dark-content
