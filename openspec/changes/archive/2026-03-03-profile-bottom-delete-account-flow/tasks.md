## 1. Profile Bottom UI Update

- [x] 1.1 Update Profile screen bottom layout to include `Удаление аккаунта`, `Выйти`, and helper text per Figma.
- [x] 1.2 Keep existing profile info rows (`Логин`, `ID аккаунта`, `ID клиента`) and divider styling intact after layout changes.
- [x] 1.3 Ensure Profile screen remains presentational and receives data/actions from the profile controller hook.

## 2. Delete Account Screen and Navigation

- [x] 2.1 Add navigation from Profile `Удаление аккаунта` entry to a dedicated Delete Account screen.
- [x] 2.2 Implement Delete Account screen content with irreversible-action warning text and destructive `Удалить аккаунт` button.
- [x] 2.3 Apply header, spacing, and button styles to match the referenced Figma nodes.

## 3. Delete Confirmation Modal

- [x] 3.1 Open confirmation modal on `Удалить аккаунт` tap with title `Вы действительно хотите удалить аккаунт?` and actions `Да` / `Нет`.
- [x] 3.2 Keep `Да` enabled at all times and close modal on `Нет` or backdrop dismiss.
- [x] 3.3 Keep confirm action side-effect free in this phase: no delete API call, no analytics events, no server-side Firebase token cleanup.

## 4. Preserve Existing Logout Behavior

- [x] 4.1 Verify `Выйти` behavior is unchanged from current implementation (same flow and outcomes).
- [x] 4.2 Ensure profile-bottom refactor does not introduce logout logic changes in controller/navigation wiring.

## 5. Validation and QA

- [ ] 5.1 Perform manual QA on iOS and Android for Profile -> Delete Account -> modal open/close flows.
- [x] 5.2 Verify copy and interaction states match spec/design (including helper text and destructive button states).
- [x] 5.3 Run lint/tests for affected files and resolve regressions before merge.
