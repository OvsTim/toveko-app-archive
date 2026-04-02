# Tasks: Edge-to-Edge Display and Dark-Content Status Bar

## 1. Add and link react-native-edge-to-edge

- [x] 1.1 Add `react-native-edge-to-edge` to project dependencies (`yarn add react-native-edge-to-edge`)
- [x] 1.2 Run `pod install` in `ios/` for iOS linking
- [x] 1.3 Confirm Android autolinking picks up the library (no extra steps required for bare RN)

## 2. Android theme

- [x] 2.1 In `android/app/src/main/res/values/styles.xml`, change `AppTheme` parent from `Theme.AppCompat.DayNight.NoActionBar` to `Theme.EdgeToEdge`
- [x] 2.2 Keep existing theme items (e.g. `android:editTextBackground`) in `AppTheme`
- [x] 2.3 If a `values-night` variant exists, update it to use the same edge-to-edge parent if the library provides a night variant; otherwise leave as per library docs

## 3. App root: SystemBars and remove StatusBar

- [x] 3.1 In `App.tsx`, import `SystemBars` from `react-native-edge-to-edge`
- [x] 3.2 Remove `StatusBar` import and all `<StatusBar … />` usages from `App.tsx`
- [x] 3.3 Remove `useColorScheme` usage used only for status bar style
- [x] 3.4 Render `<SystemBars style="dark" />` at the app root (e.g. inside `SafeAreaProvider` or immediately after, before `NavigationContainer`)
- [x] 3.5 Ensure both loading (rehydration) and main app UI render with the same SystemBars configuration (single root placement so it applies in both states)

## 4. No other StatusBar usage

- [x] 4.1 Search the repo for `StatusBar` (from `react-native`) and for `barStyle` / status bar style setters
- [x] 4.2 Remove or replace any remaining usages so the default app-wide style remains dark-content via SystemBars only
- [x] 4.3 Document in code or spec if any screen is intentionally given a different bar style later (none for this change)

## 5. Rebuild and verify

- [ ] 5.1 Rebuild iOS (`yarn ios`) and Android (`yarn android`) — run locally when Java/Xcode are available
- [ ] 5.2 On iOS: confirm status bar is dark-content on Auth, Channels, and other screens; confirm safe areas and layout look correct
- [ ] 5.3 On Android: confirm edge-to-edge (content under status/navigation bar where intended), status bar dark-content, and safe areas correct
- [ ] 5.4 Confirm no console or logcat errors related to StatusBar or system bars
