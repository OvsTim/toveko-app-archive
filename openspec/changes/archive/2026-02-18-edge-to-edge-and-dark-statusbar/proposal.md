# Proposal: Edge-to-Edge Display and Dark-Content Status Bar

## Why

- **Edge-to-edge:** Android 15+ enforces edge-to-edge display for apps targeting SDK 35; Google is expected to require this for Play Store updates. Adopting edge-to-edge now ensures compliance and consistent UX with iOS, where content already extends under system bars. The app currently uses `Theme.AppCompat.DayNight.NoActionBar` and standard safe areas; we need a dedicated solution (e.g. `react-native-edge-to-edge`) to enable content under transparent system bars and simplify safe area handling.
- **Dark-content status bar:** The app should use a single, consistent status bar style: dark-content (light icons/text on a light status bar background) across the whole app. Currently `App.tsx` toggles `StatusBar` by color scheme (`light-content` in dark mode, `dark-content` in light mode). Product requirement is to fix the default to dark-content app-wide for a consistent look.

## What Changes

- Add and configure `react-native-edge-to-edge`: install the library, switch Android theme to an edge-to-edge parent (e.g. `Theme.EdgeToEdge`), and use the library’s `SystemBars` component (or equivalent API) for system bar control.
- Replace React Native’s `StatusBar` usage with the edge-to-edge library’s system bar API so behavior is correct with transparent system bars and deprecated APIs are avoided.
- Set the default status bar style to **dark-content** app-wide (no color-scheme-based switching).
- Keep using `react-native-safe-area-context` for safe area insets so content does not sit under system bars in an unreadable way.
- Optionally document or add keyboard handling (e.g. `react-native-keyboard-controller`) if edge-to-edge affects `adjustResize` behavior; out of scope for this change unless we hit blocking issues.

## Capabilities

### New Capabilities

- **edge-to-edge-and-statusbar:** Edge-to-edge display enabled on Android (and aligned behavior on iOS where applicable) via `react-native-edge-to-edge`; system bars (status bar and, on Android, navigation bar) controlled via the library’s API; default status bar style is dark-content across the entire app; safe areas continue to be respected via `react-native-safe-area-context`.

### Modified Capabilities

- **App root / shell:** Wrap or configure the app to enable edge-to-edge and render `SystemBars` (or equivalent) with `style` set to dark-content for the status bar; remove or replace `StatusBar` from `App.tsx` and any other screen that sets status bar style.
- **Android theme:** Change `AppTheme` parent from `Theme.AppCompat.DayNight.NoActionBar` to the library’s edge-to-edge theme (e.g. `Theme.EdgeToEdge`).

## Impact

- **Dependencies:** New dependency: `react-native-edge-to-edge`.
- **Android:** `android/app/src/main/res/values/styles.xml` (and any variants) updated to use edge-to-edge parent theme; no other native code changes required if the library’s setup is followed.
- **iOS:** No theme change; may need to ensure status bar is controlled by the same API (dark-content) and that insets/safe areas remain correct.
- **Code:** `App.tsx` (and any other `StatusBar` usage) updated to use the edge-to-edge library’s API with dark-content; `SafeAreaProvider` remains.
- **UX:** Content can extend under status/navigation bars; status bar appearance is consistently dark-content (light background, dark icons) app-wide.
