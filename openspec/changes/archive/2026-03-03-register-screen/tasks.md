# Register screen – tasks

Implementation checklist. Reference: `specs/register-screen/spec.md`, `design.md`.

- [x] **Navigation** – Add `Register` to `RootStackParamList` in `src/navigation/types.ts`. Add `Register` stack screen in `RootStack.tsx` with default header (title "Регистрация", headerStyle `#F5F5F5`, headerShadowVisible: false).
- [x] **Auth layout** – Update `AuthScreen.styles.ts`: title–form gap 40px, between inputs 8px, form–buttons 24px, between Login and Register 2px; keep 16px horizontal padding. Ensure form wraps both "Войти" and "Регистрация" with correct gaps.
- [x] **Auth Register button** – Add "Регистрация" button (Ghost variant, full width) below "Войти" in `AuthScreen.tsx`. In `useAuthController` (or screen) add navigation to `Register` on press; pass navigation via `useNavigation()` if needed.
- [x] **Register screen** – Add `src/screens/Register/`: `RegisterScreen.tsx` (presentational), `useRegisterController.ts` (single action: open `mailto:support@toweco.ru` via `Linking.openURL`), `RegisterScreen.styles.ts`. Body copy per spec; Primary button "Запросить доступ" wired to controller.
- [x] **Export and stack** – Export `RegisterScreen` from `src/screens/Register/index.ts` and register it in `RootStack.tsx` as the `Register` screen.
