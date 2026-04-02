# Design: Add Inter Font to App

## Context

The app uses a theme at `src/types/theme.ts` with `typography.fontFamily.default: 'Inter'`. The Text component at `src/components/Text/` and variants (body, caption, label, title, heading) use fontSize, fontWeight, and lineHeight from the theme but do not set `fontFamily`. Avatar, Button, Input, ChannelCard, and ChannelsHeader render text via the Text component or raw Text/TextInput with custom styles; none apply Inter. React Native 0.83 uses autolinking; custom fonts require `react-native-asset` (or equivalent) to link font files into iOS and Android builds.

## Goals / Non-Goals

**Goals:**

- Inter font files bundled in the app and linked for iOS and Android.
- All text-rendering components use Inter via the theme.
- Visual verification that Inter displays on Auth, Channels, ChannelCard, Avatar, Button, Input.

**Non-Goals:**

- Variable fonts, font subsetting, or dynamic font loading.
- Changing typography scale or weights; only adding font family.

## Decisions

### 1. Font files and location

Place Inter TTF files in `src/assets/fonts/`. Use at minimum: Inter-Regular.ttf, Inter-Medium.ttf, Inter-SemiBold.ttf, Inter-Bold.ttf (to support fontWeight 400, 500, 600, 700). Source from Google Fonts (https://fonts.google.com/specimen/Inter).

### 2. Asset linking: react-native-asset

Use `react-native-asset` (or `@callstack/react-native-asset`) to link fonts. Add `react-native.config.js` at project root with `assets: ['./src/assets/fonts/']`. Run `npx react-native-asset` after adding font files. Optionally add a `postinstall` script so `yarn install` runs asset linking; otherwise document the step in README or the change tasks.

### 3. Theme and font name

Keep `typography.fontFamily.default: 'Inter'` in the theme. React Native uses the PostScript/family name; for Inter TTF files the family name is typically `Inter`. Components reference `typography.fontFamily.default`—no hardcoded font names.

### 4. Where to apply fontFamily

- **Text component:** Add `fontFamily: typography.fontFamily.default` to the base style in `Text.styles.ts`. All variants inherit it.
- **Avatar:** Uses Text component for letters; Text will apply Inter once base style includes fontFamily. If Avatar uses raw Text with custom styles, ensure fontFamily is set (or use Text with a style override that preserves fontFamily).
- **Button:** Uses Text component for label; inherits Inter from Text.
- **Input:** Uses Text for error, Animated.Text for floating label; add fontFamily to floating label styles and ensure Text inherits it.
- **ChannelCard, ChannelsHeader:** Use Text component; inherit Inter.

### 5. Verification

Manual verification: run app on iOS and Android; inspect AuthScreen title, ChannelsScreen header, ChannelCard text, Avatar letters, Button labels, Input labels. Confirm text renders in Inter (distinguishable from system font). Check console/logcat for font fallback or loading errors.

## Risks / Trade-offs

- **Bundle size:** Inter font files add ~200–400 KB. Acceptable for app consistency with design system.
- **Postinstall timing:** If postinstall runs `react-native-asset` before fonts exist (e.g. in CI before assets are committed), it may fail. Mitigation: commit font files with the change, or make postinstall conditional; document manual step if needed.

## Migration Plan

1. Create `src/assets/fonts/` and add Inter TTF files.
2. Add `react-native.config.js` with assets path; add `react-native-asset` dev dependency; run `npx react-native-asset`.
3. Update `Text.styles.ts` base style with `fontFamily: typography.fontFamily.default`.
4. Update Avatar, Input, and any other components that use raw Text/Animated.Text with custom styles to include fontFamily.
5. Rebuild iOS and Android; verify Inter displays on key screens.

## Open Questions

- None. If Inter-Medium.ttf requires a different family name on a platform, we can add `typography.fontFamily.medium` and use it where needed; default is `Inter` for all weights.
