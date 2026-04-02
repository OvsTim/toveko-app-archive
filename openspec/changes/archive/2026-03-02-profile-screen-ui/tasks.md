# Tasks: Profile Screen UI

## 1. Profile header

- [x] 1.1 Add `ProfileHeader` component and `ProfileHeader.styles.ts` in `src/screens/Profile/`: background neutral.100 (#F5F5F5), shadow 0px 1px 0px rgba(23,23,23,0.05), safe-area top padding, horizontal padding consistent with ChannelsHeader (e.g. spacing['4x']), title "Профиль" (or per design).
- [x] 1.2 In `RootStack.tsx`, set Profile screen options to use `header: () => <ProfileHeader />`, `headerShown: true`, `headerShadowVisible: false`, `headerStyle: { backgroundColor: neutral[100] }` so Profile header matches Channels/Channel Search.

## 2. Profile controller

- [x] 2.1 Implement `useProfileController`: expose profile data (mock or from store if available), `isLogoutModalVisible`, `showLogoutModal` (set true), `hideLogoutModal` (set false), `confirmLogout` (hide modal and perform logout stub or auth store logout). Optional: `onLogoutPress` that calls `showLogoutModal`.
- [x] 2.2 Controller SHALL own all state for modal and logout; no modal or logout state in the screen component.

## 3. Profile screen content

- [x] 3.1 Update `ProfileScreen` to use `useProfileController`; render three rows (Логин, ID аккаунта, ID клиента) with gray dividers and «Выйти» button (light red bg, darker red text) at bottom. Screen presentational only.
- [x] 3.2 Add or update `ProfileScreen.styles.ts` for rows and logout button; wire «Выйти» to controller’s open-modal action.

## 4. Logout confirmation modal

- [x] 4.1 Implement logout confirmation modal: title «Выйти из аккаунта?», body «После выхода вы не будете получать уведомления о новых отзывах.»; buttons «Отменить» (left) and «Подтвердить» (right). Visibility from `isLogoutModalVisible`; «Подтвердить» → `confirmLogout`, «Отменить»/backdrop → `hideLogoutModal`.
- [x] 4.2 On Android, handle hardware back: `Modal` `onRequestClose` SHALL call `hideLogoutModal` so back key dismisses without logging out.

## 5. Wire and verify

- [x] 5.1 Export ProfileHeader from Profile screen module if needed; ensure RootStack and Profile screen render correctly. Manual test: open Profile → header matches Channels; tap logout → modal appears; cancel → modal closes; confirm → logout runs and modal closes.
