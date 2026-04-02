## 1. Update iOS Search Bar Styles

- [x] 1.1 Update `src/screens/Channels/ChannelsHeader.styles.ts` to apply iOS-only overrides for vertical padding on the search input wrapper(s).
- [x] 1.2 Update `TextInput` styling on iOS to vertically center entered value text (including when placeholder is visible).
- [x] 1.3 Update placeholder-only row styling on iOS so the placeholder text is vertically centered relative to the search icon.
- [x] 1.4 Ensure the overall control height (36) and horizontal padding/border/radius remain unchanged so layout and hit targets do not regress.

## 2. Verification

- [x] 2.1 Run a quick TypeScript/ESLint check and ensure the app compiles after style changes.
- [x] 2.2 Smoke test on iOS: collapsed placeholder-only state centered; focused/typed state centered with the same icon alignment.
- [x] 2.3 Smoke test on Android: placeholder and entered text remain visually consistent (no regressions from iOS-only overrides).

