# Register screen – proposal

## Why

Users need a clear path to request app access. Self-registration is not supported; access is granted after a request to support. Adding a Register entry point on the start (auth) screen and a dedicated Register screen with instructions and an email action aligns the app with the design and makes the flow discoverable.

## What Changes

- **Start (Auth) screen**
  - Add a "Регистрация" (Register) button below the "Войти" (Login) button.
  - Match Figma layout: spacing between title and form 40px; between inputs 8px; between inputs block and buttons 24px; between Login and Register buttons 2px. Horizontal padding 16px.
- **Register screen (new)**
  - Default app header: back button, title "Регистрация" (Heading/Page style).
  - Body copy: explain that self-registration is unavailable and that users should send a request to support@toweco.ru (company name, full name, contact). Mention response during business hours.
  - Primary button "Запросить доступ": opens the default email client with recipient `support@toweco.ru` (mailto from caption).
- **Navigation**
  - Add `Register` route; navigate to it from the new Register button on the Auth screen.

## Capabilities

### New Capabilities

- `register-screen`: Register entry on the auth screen (button, layout per Figma) and a dedicated Register screen with copy and "Запросить доступ" opening mailto:support@toweco.ru; default header style.

### Modified Capabilities

- (none)

## Impact

- **Screens**: `src/screens/Auth/` (AuthScreen + styles), new `src/screens/Register/` (RegisterScreen, controller, styles).
- **Navigation**: `RootStack.tsx`, `types.ts` (add `Register` to `RootStackParamList`).
- **Design source**: Figma file "Товеко Новое (Copy)" – Start screen node `9769-919`, Register screen node `11189-4486`.
