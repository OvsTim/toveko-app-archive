# Design: Edge-to-Edge Display and Dark-Content Status Bar

## Context

The app uses React Native 0.83.2 with `SafeAreaProvider` and React Navigation. `App.tsx` sets `StatusBar` with `barStyle={isDarkMode ? 'light-content' : 'dark-content'}`. Android uses `Theme.AppCompat.DayNight.NoActionBar` in `styles.xml`. The product requirement is: (1) enable edge-to-edge display via `react-native-edge-to-edge`, and (2) use dark-content status bar as the default for the whole app. The library provides `SystemBars` and recommends replacing `StatusBar` when using edge-to-edge to avoid deprecated Android APIs and inconsistent behavior.

## Goals / Non-Goals

**Goals:**

- Enable edge-to-edge display on Android (and consistent behavior on iOS) using `react-native-edge-to-edge`.
- Use the library’s API (e.g. `SystemBars`) for status bar (and navigation bar on Android) instead of React Native’s `StatusBar`.
- Set default status bar style to **dark-content** app-wide (no switching by color scheme).
- Preserve correct safe area handling with `react-native-safe-area-context`.

**Non-Goals:**

- Per-screen status bar style overrides (unless required later; this change fixes one global style).
- Changing navigation bar style on Android beyond what is needed for edge-to-edge and dark-content consistency.
- Adding `react-native-keyboard-controller` in this change (only if we encounter keyboard/inset issues).

## Decisions

### 1. Library and API

Use **react-native-edge-to-edge** (zoontek). Use the **SystemBars** component for controlling status bar and navigation bar. This replaces the built-in `StatusBar` and avoids deprecated Android 15 APIs. SystemBars `style` supports `"light"` (light content on dark background) and `"dark"` (dark content on light background). For “dark-content” we use **style="dark"** (dark icons/text on light bar).

### 2. Android theme

Current parent: `Theme.AppCompat.DayNight.NoActionBar`. Per library docs, the corresponding edge-to-edge theme is **Theme.EdgeToEdge**. Update `android/app/src/main/res/values/styles.xml` so `AppTheme` has `parent="Theme.EdgeToEdge"`. Keep existing customizations (e.g. `android:editTextBackground`) where applicable.

### 3. Where to set SystemBars

Render **one** `SystemBars` at the app root (e.g. in `App.tsx` inside `SafeAreaProvider` or immediately after), with:

- **style:** `"dark"` for both status bar and navigation bar (dark-content app-wide).
- **hidden:** `false` (default) so bars are visible.

Do not depend on `useColorScheme()` for status bar style; always use dark-content. Remove all `StatusBar` imports and usages from `App.tsx` and ensure no other file sets a different global status bar style unless we explicitly add overrides later.

### 4. iOS

The library’s `SystemBars` works on iOS. Keep `UIViewControllerBasedStatusBarAppearance` as needed (currently `false` in Info.plist so the app controls the status bar). No theme change on iOS; edge-to-edge is already the norm. Ensure SystemBars with `style="dark"` is applied so the status bar is dark-content on iOS as well.

### 5. Safe areas

Continue using **SafeAreaProvider** and **SafeAreaView** (or inset hooks) from `react-native-safe-area-context`. No change to how screens consume insets; edge-to-edge only makes the system bars transparent and does not remove the need for safe area padding.

### 6. Modals

If the app uses React Native’s built-in `Modal`, the library docs note that modals run in a separate native context and recommend `statusBarTranslucent` and `navigationBarTranslucent` set to `true`, or using React Navigation modals. We will follow that only if we use native Modals; React Navigation stack modals are fine with the root SystemBars.

## Risks / Trade-offs

- **Android 15 emulator:** There is a known issue with navigation bar style on the Android 15 emulator when fully transparent; behavior on physical devices is correct. We accept this for now.
- **Keyboard:** Edge-to-edge can affect `adjustResize` on Android. If we see layout issues with inputs, we will address in a follow-up (e.g. react-native-keyboard-controller).

## Migration Plan

1. Add `react-native-edge-to-edge` and run install/link (e.g. `pod install` for iOS).
2. Update Android `styles.xml` to use `Theme.EdgeToEdge` as parent.
3. In `App.tsx`, remove `StatusBar` and `useColorScheme` for bar style; add `SystemBars` with `style="dark"` at the root.
4. Search the repo for any other `StatusBar` usage and replace or remove so the default stays dark-content.
5. Rebuild iOS and Android; verify edge-to-edge (content under bars where intended) and dark-content status bar on all screens.

## Open Questions

- None. If we later need per-screen status bar styles, we can use `SystemBars.pushStackEntry` / `popStackEntry` in navigation or screen focus logic.
