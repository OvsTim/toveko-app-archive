# Register screen – design

## Context

- Auth (start) screen already has title "Авторизация", Login/Password inputs, and "Войти" button. It uses a controller hook and theme spacing.
- App uses React Navigation native stack; header style is consistent (e.g. Channels: `#F5F5F5`, shadow off).
- Design is defined in Figma: "Товеко Новое (Copy)", nodes `9769-919` (Auth with Register button) and `11189-4486` (Register screen).

## Goals / Non-Goals

**Goals:**

- Add Register button to Auth screen with spacing matching Figma (40px title–form, 8px between inputs, 24px password–button, 2px between buttons; 16px horizontal padding).
- New Register screen with default header, body copy, and "Запросить доступ" button that opens `mailto:support@toweco.ru`.
- Use existing screen–controller pattern and theme where possible.

**Non-Goals:**

- No self-registration form; no API for registration.
- No change to login or auth logic beyond adding navigation to Register.

## Decisions

### 1. Auth screen layout (Figma alignment)

- **Margin title → first input**: 40px (Figma `Title+Inputs` gap). Map to theme spacing (e.g. `spacing['10x']`).
- **Margin between inputs**: 8px. Use explicit outer spacing in Auth so built-in Input container margin does not distort gaps.
- **Password input → first button**: 24px. Apply as explicit outer spacing in Auth.
- **Between "Войти" and "Регистрация"**: 2px (Figma `Btns` gap).
- **Register button**: Ghost variant, XLarge size, label "Регистрация", full width.
- **Centering and keyboard**: Content vertically centered when space allows (`scrollContent` with `justifyContent: 'center'`); keep `KeyboardAvoidingView` and `ScrollView` so the screen remains keyboard avoidable.

**Rationale:** Keeps implementation aligned with design and avoids arbitrary spacing.

### 2. Register screen structure

- **Header:** Same header styling as Profile screen: custom header component with back button and title "Регистрация" (same layout, shadow as ProfileHeader). Header background #F5F5F5.
- **Content area:** Background #FFFFFF. Scrollable content.
- **Body:** Body copy (Body/Secondary) aligned to top with top margin 20px. Copy: *"Самостоятельная регистрация недоступна. Чтобы получить доступ, отправьте запрос на support@toweco.ru. Укажите название компании, ФИО и контакт. В рабочее время ответим и откроем доступ."*
- **Button:** Primary, Large, label "Запросить доступ", aligned to bottom of content area. Bottom offset = safe area bottom inset + 16px. `onPress` opens system email with `mailto:support@toweco.ru`.

**Rationale:** Minimal new surface; reuses header and Button; mailto is the requested "open email from caption" behavior.

### 3. Screen–controller pattern for Register

- Add `useRegisterController.ts`: no form state; single action `requestAccess` that calls `Linking.openURL('mailto:support@toweco.ru')`. Optional: wrap in try/catch and surface failure (e.g. no mail client) via a simple message or leave to system.
- RegisterScreen is presentational only: render copy + button, wire button to controller.

**Rationale:** Matches AGENTS.md and existing Auth screen pattern; keeps screen thin and testable.

### 4. Navigation

- Add `Register: undefined` to `RootStackParamList`.
- In Auth controller (or screen): navigate to `Register` on Register button press (`navigation.navigate('Register')`). Auth screen needs access to navigation (hook or prop); use `useNavigation()` from React Navigation if not already available.
- Register screen in `RootStack`: same header pattern as Channels/Profile (headerShown: true, title, headerStyle).

**Rationale:** Single new route; no deep linking or conditional stacks required.

## Risks / Trade-offs

- **Mailto not available (e.g. no mail app)** → System will handle; optional: catch and show "Не удалось открыть почту" or similar. Start without extra UX to keep scope small.
- **Theme tokens vs Figma px** → If 40/8/24/2 don’t match theme scale, use numeric values for this screen to match Figma; document in code comment. Prefer adding theme tokens later if design system is updated.

## Migration Plan

- No data or API migration. Deploy as normal: add route, screen, and Auth button in one release. No feature flag required unless product wants a gradual rollout.

## Open Questions

- None for MVP. Optional later: analytics on "Запросить доступ" taps, or prefill mail body with app version/device.
