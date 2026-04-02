# Spec: Inter Font in App

## ADDED Requirements

### Requirement: Inter font files are bundled and linked

Inter font files SHALL be added to the app assets and linked for both iOS and Android so the font is available at runtime.

#### Scenario: Font files in assets

- **WHEN** assets are prepared
- **THEN** Inter font files (at minimum: Inter-Regular.ttf, Inter-Medium.ttf, Inter-SemiBold.ttf, Inter-Bold.ttf) SHALL be placed in `src/assets/fonts/`

#### Scenario: Fonts linked on iOS and Android

- **WHEN** the build runs
- **THEN** iOS SHALL have Inter listed in Info.plist (UIAppFonts) and in the Xcode project
- **AND** Android SHALL have Inter in `android/app/src/main/res/font/` and registered in the app

#### Scenario: Linking tool used

- **WHEN** linking custom fonts
- **THEN** `react-native.config.js` SHALL declare `assets: ['./src/assets/fonts/']`
- **AND** `npx react-native-asset` (or equivalent) SHALL be run after adding font files
- **AND** postinstall or a documented step SHALL run asset linking so new developers get fonts without manual steps

### Requirement: Theme exposes Inter font family

The theme typography SHALL expose the correct font family name for use in styles.

#### Scenario: Theme font name matches linked assets

- **GIVEN** Inter is linked
- **WHEN** components use `typography.fontFamily`
- **THEN** `typography.fontFamily.default` SHALL be `'Inter'` (or the exact PostScript name required by the platform)

### Requirement: Components apply Inter via theme

All text-rendering components SHALL use the theme's font family so Inter is applied consistently.

#### Scenario: Text component uses Inter

- **GIVEN** the Text component at `src/components/Text/`
- **WHEN** it renders
- **THEN** base styles SHALL include `fontFamily: typography.fontFamily.default`
- **AND** all variants (body, caption, label, title, heading) SHALL inherit this font family

#### Scenario: Other components use Inter

- **GIVEN** components that render text (Avatar, Button, Input, ChannelCard, ChannelsHeader, etc.)
- **WHEN** they use Text or style text elements
- **THEN** they SHALL use the shared Text component where possible
- **AND** where raw Text, Animated.Text, or TextInput is used with custom styles, those styles SHALL include `fontFamily: typography.fontFamily.default` (or come from the Text component / theme)

#### Scenario: No hardcoded font names

- **WHEN** any component or style file is inspected
- **THEN** font family SHALL NOT be hardcoded (e.g. `fontFamily: 'Inter'` inline); it SHALL come from `typography.fontFamily` in the theme

### Requirement: Inter applies correctly (verification)

Inter SHALL be visually applied and verifiable on both platforms.

#### Scenario: Visual verification on iOS

- **WHEN** the app runs on iOS (simulator or device)
- **THEN** Auth, Channels, ChannelCard, and other text-heavy screens SHALL display text in Inter (distinguishable from system San Francisco)
- **AND** no font fallback warnings SHALL appear in the console

#### Scenario: Visual verification on Android

- **WHEN** the app runs on Android (emulator or device)
- **THEN** the same screens SHALL display text in Inter (distinguishable from system Roboto)
- **AND** no font-related errors SHALL appear in logcat

#### Scenario: Verification checklist

- **WHEN** implementing this spec
- **THEN** the following SHALL be verified:
  1. Font files exist in `src/assets/fonts/`
  2. `react-native.config.js` includes the fonts path
  3. `npx react-native-asset` has been run
  4. `Text.styles.ts` base style includes `fontFamily: typography.fontFamily.default`
  5. AuthScreen title, ChannelsScreen header, and ChannelCard text render in Inter
  6. Avatar letters render in Inter (21px, 600)
  7. Button and Input labels render in Inter
