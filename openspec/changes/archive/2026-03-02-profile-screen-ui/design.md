# Design: Profile Screen UI

## Context

The Profile screen is a stub. Figma defines a full Profile UI with user data, a logout button, and a confirmation modal before logout. Channels and Channel Search use a consistent header: background `#F5F5F5` (neutral.100), light shadow, safe-area padding, and custom header components where needed. The Profile screen currently uses the default stack header (title "Profile" only) and does not match that styling.

**Constraints:** Follow the Screen–Controller pattern (AGENTS.md): Profile screen has `useProfileController`; screen is presentational. Reuse theme (neutral, spacing, radius, typography) and align header with existing screens.

## Goals / Non-Goals

**Goals:**

- Profile screen shows user/profile data and a logout button per Figma (node 9782-6508).
- Tapping logout opens a confirmation modal (Figma node 9783-2300); user can confirm (logout) or cancel (dismiss modal).
- Profile screen header matches app header styling: same background, shadow, and safe-area treatment as Channels and Channel Search.
- Controller owns: profile data (or loading state), modal visibility, logout action; screen only renders layout and wires callbacks.

**Non-Goals:**

- Implementing real auth/logout API or token clearing in this change (can be stubbed or wired later); focus is UI and flow.
- Editing profile data or other profile actions beyond logout.
- Changing navigation stack or how the user reaches Profile (e.g. from Channels header remains unchanged).

## Decisions

### 1. Header styling

- **Decision:** Use the same header treatment as Channels and Channel Search for the Profile screen. Concretely: `headerShown: true`, `headerShadowVisible: false`, `headerStyle: { backgroundColor: '#F5F5F5' }` (or `neutral[100]`), and a **custom header component** that renders the title "Профиль" (or "Profile" if product uses EN) with safe-area top padding and the same vertical/horizontal padding and shadow as `ChannelsHeader` / `ChannelSearchHeader`.
- **Rationale:** Profile is a main app screen; visual consistency with Channels and Channel Search reduces fragmentation. The default stack header does not expose the same shadow and padding; a custom header component guarantees parity.
- **Implementation:** Add `ProfileHeader` in `src/screens/Profile/` (or reuse a shared base if we introduce one later). Use `useSafeAreaInsets()` and theme spacing/neutral for padding and background. Register in `RootStack` for the Profile screen via `options={{ header: () => <ProfileHeader /> }}` (and remove or override default `title` so the custom header controls the title).

### 2. Logout confirmation modal

- **Decision:** Use a single confirmation modal component (can live in Profile feature folder or in `@components` if we want reuse). Modal copy (from design screenshots): title **«Выйти из аккаунта?»**, body **«После выхода вы не будете получать уведомления о новых отзывах.»**, buttons **«Отменить»** (left, white bg / black text) and **«Подтвердить»** (right, dark bg / white text). Controller owns `isLogoutModalVisible`, `showLogoutModal`, `hideLogoutModal`, and `confirmLogout`. Tapping logout button sets `isLogoutModalVisible = true`; tapping «Подтвердить» calls `confirmLogout`; tapping «Отменить» or backdrop hides the modal.
- **Rationale:** Avoids accidental logout; matches Figma and user expectation. Keeping modal state in the controller fits the Screen–Controller pattern.
- **Implementation:** Use React Native `Modal` (or a shared `ConfirmModal` if we add one). (Exact copy above.) No modal in the codebase yet — this change introduces the pattern for Profile.

### 3. Profile data on screen

- **Decision:** Screen displays three rows (from design screenshots): **Логин** (value e.g. email), **ID аккаунта** (value e.g. "17"), **ID клиента** (value e.g. "20"). Each row: label left, value right; thin gray divider between rows. One primary button at bottom: **«Выйти»** (light red background, darker red text, rounded). Data from controller (`profile` or discrete fields); screen presentational. Mock data ok if no API yet.
- **Rationale:** Keeps data and loading in the controller; screen only lays out. Exact labels and button style from design.

### 4. Controller API

- **Decision:** `useProfileController` returns at least: `profile` (or user fields), `onLogoutPress` (opens modal), `isLogoutModalVisible`, `hideLogoutModal`, `confirmLogout`. Optional: `isLoading`, `error` when we wire real API. Navigation (e.g. redirect after logout) can be inside `confirmLogout` or injected via param; for UI-only, `confirmLogout` can just close modal and call a stub or auth store logout.
- **Rationale:** Single place for modal and logout logic; screen stays dumb.

## Risks / Trade-offs

- **Modal accessibility and back button (Android):** Dismiss modal on hardware back. Controller’s `hideLogoutModal` should be callable from modal’s back/cancel; consider `Modal` `onRequestClose` for Android.

- **Header duplication:** Three screens (Channels, Channel Search, Profile) each have custom headers with similar styles. Acceptable for now; a shared `AppHeader` or layout can be extracted later if we want to DRY.

## Migration Plan

1. Add `ProfileHeader` and styles to match Channels/Channel Search header (background, shadow, safe area, title "Профиль").
2. Update `RootStack` Profile screen options to use `ProfileHeader` and same `headerStyle`/`headerShadowVisible` as other main screens.
3. Implement `useProfileController`: profile data (mock if needed), `isLogoutModalVisible`, `showLogoutModal`, `hideLogoutModal`, `confirmLogout`; `onLogoutPress` = `showLogoutModal`.
4. Implement Profile screen content: layout from Figma (data + logout button); wire logout button to `onLogoutPress`.
5. Implement logout confirmation modal (content and buttons per Figma 9783-2300); control visibility and confirm/cancel from controller.
6. Manual test: open Profile, check header looks like Channels; tap logout → modal appears; cancel → modal closes; confirm → logout runs and modal closes.

## Open Questions

- _(None; copy and layout are fixed from design screenshots — see spec UI details.)_
